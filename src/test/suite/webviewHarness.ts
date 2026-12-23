import * as assert from 'assert';
import * as fs from 'fs';
import * as path from 'path';
import * as vm from 'vm';
import * as yaml from 'js-yaml';
import { stripCustomTags } from '../../yamlParser';

const extensionRoot = path.resolve(__dirname, '../../../');
const samplesDir = path.join(extensionRoot, 'samples');
const webviewScript = fs.readFileSync(path.join(extensionRoot, 'media', 'webview.js'), 'utf8');

// Runs media/webview.js in a Node VM with a minimal DOM stub and returns the
// HTML the renderer writes into #content. The VS Code integration tests can
// only see the webview shell, so rendered output is asserted here.
// `followUp` is extra code run inside the webview context after the first render,
// e.g. to switch the selected Bitbucket pipeline and re-render.
export function renderInWebview(platform: string, yamlContent: string, followUp?: string): string {
	const { context, getElement } = loadWebview(platform, yamlContent);
	if (followUp) {
		vm.runInContext(followUp, context);
	}
	return getElement('content').innerHTML;
}

// Renders the YAML, then clicks a rendered Mermaid node as Mermaid 13 emits it
// (<g class="node" data-id="...">) and returns the id of the element scrolled to.
export function clickDiagramNode(platform: string, yamlContent: string, nodeId: string): string | undefined {
	const { getElement } = loadWebview(platform, yamlContent);
	let scrolledTo: string | undefined;
	const node = { dataset: { id: nodeId } };
	const target = {
		closest: (selector: string) => selector === '.mermaid g.node' ? node : null
	};
	for (const handler of getElement('content').listeners.click || []) {
		handler({ target });
	}
	for (const [id, el] of Object.entries(getElement.all())) {
		if ((el as any).scrolled) { scrolledTo = id; }
	}
	return scrolledTo;
}

function loadWebview(platform: string, yamlContent: string) {
	const elements: Record<string, any> = {};
	const getElement = (id: string) => {
		if (!elements[id]) {
			const listeners: Record<string, ((event: any) => void)[]> = {};
			elements[id] = {
				innerHTML: '', textContent: '', style: {}, listeners,
				addEventListener: (type: string, handler: (event: any) => void) => { (listeners[type] ||= []).push(handler); },
				scrollIntoView: () => { elements[id].scrolled = true; }
			};
		}
		return elements[id];
	};
	getElement.all = () => elements;
	let messageHandler: ((event: any) => void) | undefined;

	const context: any = {
		acquireVsCodeApi: () => ({ postMessage: () => {} }),
		jsyaml: yaml,
		mermaid: { initialize: () => {}, run: () => {} },
		console,
		setTimeout: () => 0,
		JSON,
		Object,
		Array,
		String,
		Set,
		document: {
			readyState: 'complete',
			getElementById: getElement,
			getElementsByClassName: () => [{}],
			addEventListener: () => {},
			createElement: () => {
				const el: any = { innerHTML: '' };
				Object.defineProperty(el, 'textContent', {
					set(value: string) {
						el.innerHTML = String(value)
							.replace(/&/g, '&amp;')
							.replace(/</g, '&lt;')
							.replace(/>/g, '&gt;');
					}
				});
				return el;
			}
		}
	};
	context.window = context;
	context.pvConfig = {
		platform,
		layoutPreference: 'automatic',
		palette: ['#111111', '#222222', '#333333', '#444444', '#555555', '#666666'],
		edgeColor: '#ffffff',
		highlightColor: '#ffffff',
		accent: '#ffffff',
		cardBg: '#000000',
		textColor: '#ffffff'
	};
	context.addEventListener = (type: string, handler: (event: any) => void) => {
		if (type === 'message') { messageHandler = handler; }
	};

	vm.createContext(context);
	vm.runInContext(webviewScript, context);
	assert.ok(messageHandler, 'webview.js did not register a message handler');
	// The extension strips custom tags (e.g. !reference, !Ref) before posting the YAML
	messageHandler!({ data: { command: 'refreshData', yamlContent: stripCustomTags(yamlContent) } });
	return { context, getElement };
}

export function readSample(file: string): string {
	return fs.readFileSync(path.join(samplesDir, file), 'utf8');
}

export function assertRendered(html: string) {
	assert.ok(html.length > 0, 'Expected rendered content');
	assert.ok(!html.includes('error-container'), `Expected no error, got: ${html.substring(0, 500)}`);
}
