import os
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
 for width in [1280,390,320]:
  p=b.new_page(viewport={'width':width,'height':850})
  p.set_default_timeout(4000)
  p.goto('http://127.0.0.1:3177/',wait_until='networkidle')
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
  p.get_by_text('Try an example',exact=False).click()
  field=p.locator('textarea')
  assert '40,000' in field.input_value()
  field.fill('support tickets')
  p.reload()
  p.get_by_text('Draft restored').wait_for()
  assert field.input_value()=='support tickets'
  p.get_by_text('Clear draft').click()
  p.reload(wait_until='networkidle')
  assert field.input_value()==''
  print(width,'OK')
