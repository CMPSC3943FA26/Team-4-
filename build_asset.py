from pathlib import Path
import base64, json
root = Path(__file__).resolve().parent
names = ['applause', 'airhorn', 'background-music']
audio = {name: 'data:audio/mpeg;base64,' + base64.b64encode((root / 'assets' / 'audio' / (name + '.mp3')).read_bytes()).decode() for name in names}
(root / 'assets' / 'embedded-assets.js').write_text('const GTP_AUDIO = ' + json.dumps(audio) + ';\nconst GTP_EXPORT_CSS = ' + json.dumps((root / 'style.css').read_text()) + ';\n')
