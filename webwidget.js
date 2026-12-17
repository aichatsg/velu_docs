// AiChat web widget (ported from Mintlify, where this file held a raw <script> tag).
(function () {
  if (typeof document === 'undefined' || document.getElementById('ai-chat-widget')) return;
  var s = document.createElement('script');
  s.type = 'module';
  s.src = 'https://widget.aichat.com/dist/ai-chat-widget.js';
  s.id = 'ai-chat-widget';
  s.setAttribute('data-api-key', 'cm7vkyu6604or16rbrd8xsopb');
  s.setAttribute('data-org-id', 'organization-live-048536b2-8d20-4d81-8b20-7c3ae1e21f32');
  document.body.appendChild(s);
})();
