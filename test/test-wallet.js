// A scripted wallet for tests, not a model. It answers in the shape AI Wallet answers in, asks for the page's own
// tools and then writes a fixed line, so the test checks the tools, the scrolling and the cards. It says nothing
// about how well a real model answers.
(() => {
  const SCRIPT = [
    [/AI product/i, [['read_project', { project: 'Krutrim' }], ['show_screens', { screens: ['krutrim-checkout', 'krutrim-widgets'] }]],
      'Scripted test answer about Krutrim.'],
    [/redesign/i, [['read_project', { project: 'Ola Food' }], ['show_screens', { screens: ['ola-before', 'ola-final'] }]],
      'Scripted test answer about Ola Food.'],
    [/bad id/i, [['show_screens', { screens: ['nope'] }]], 'Scripted test answer after a failed call.'],
    [/./, [['read_background', {}]], 'Scripted test answer about his background.'],
  ];
  let calls = 0;
  window.testWalletLog = [];
  window.aiwallet = {
    isAIWallet: true,
    host: 'extension',
    onLink: () => () => undefined,
    async request(method, params, onEvent) {
      if (method === 'status' || method === 'connect') {
        return { connected: true, providerName: 'Test wallet', model: 'scripted', reads: { image: false, pdf: false } };
      }
      if (method !== 'chat') {
        return {};
      }
      const messages = params.messages;
      window.testWalletLog.push({ messages, tools: params.tools });
      const at = messages.findLastIndex((m) => m.role === 'user');
      const asked = JSON.stringify(messages[at].content);
      const [, steps, line] = SCRIPT.find(([pattern]) => pattern.test(asked));
      const done = messages.slice(at).filter((m) => m.role === 'tool').length;
      onEvent?.({ kind: 'start', providerName: 'Test wallet', model: 'scripted' });
      await new Promise((resolve) => setTimeout(resolve, 150));
      if (done < steps.length) {
        const [name, args] = steps[done];
        calls += 1;
        return {
          message: { role: 'assistant', content: '', toolCalls: [{ id: `call_${calls}`, name, arguments: args }] },
          finishReason: 'toolCalls', model: 'scripted',
        };
      }
      onEvent?.({ kind: 'text', delta: line });
      return { message: { role: 'assistant', content: line }, finishReason: 'stop', model: 'scripted' };
    },
  };
})();
