from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
root=Path(__file__).resolve().parent.parent
im=Image.new('RGBA',(512,512));d=ImageDraw.Draw(im)
d.rounded_rectangle((64,64,448,448),radius=96,fill='#087a60')
d.rounded_rectangle((138,146,374,330),radius=48,fill='#ffffff')
d.polygon([(165,310),(165,370),(233,323)],fill='#ffffff')
d.line([(186,235),(232,277),(325,199)],fill='#087a60',width=25,joint='curve')
for n in (16,32,48,128): im.resize((n,n),Image.Resampling.LANCZOS).save(root/f'icons/icon-{n}.png')
promo=Image.new('RGB',(880,560),'#eef5f1');promo.paste(im.resize((160,160)),(54,54),im.resize((160,160)))
f='/System/Library/Fonts/STHeiti Medium.ttc'
p=ImageDraw.Draw(promo)
p.text((230,88),'贸伴',font=ImageFont.truetype(f,66),fill='#123f33')
p.text((66,268),'在客户对话里，把业务接下去',font=ImageFont.truetype(f,43),fill='#163e33')
p.text((68,354),'回复润色  ·  聊天翻译  ·  客户跟进',font=ImageFont.truetype(f,31),fill='#476d60')
p.text((68,465),'WhatsApp Web 外贸客户助手',font=ImageFont.truetype(f,25),fill='#476d60')
promo.resize((440,280),Image.Resampling.LANCZOS).save(root/'store/assets/promo-440x280.png')
