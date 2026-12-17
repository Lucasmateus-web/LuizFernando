#!/usr/bin/env python3
"""Builds the optimised media set from acervo/original (never modified).

Writes public/media/**, src/shared/media/inventory.json and docs/media-inventory.md.
Run: python3 scripts/build-media.py   (needs Pillow and ffmpeg)
"""
import json, os, subprocess, shutil, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "acervo", "original")
OUT = os.path.join(ROOT, "public", "media")
FOLDERS = {
    "BC": "BOMBEIRO CIVIL",
    "BR": "BRIGADA DE INC#U00caNDIO",
    "N33": "NR 33",
    "N35": "NR35",
    "RA": "RESG EM ALTURA NBR 16.710",
}
SECTION_NAME = {"BC": "Bombeiro Civil", "BR": "Brigada de Incêndio", "N33": "NR-33", "N35": "NR-35", "RA": "Resgate em altura (NBR 16.710)"}


def listing(prefix):
    folder = os.path.join(SRC, FOLDERS[prefix])
    files = sorted(os.listdir(folder))
    return folder, files


# id -> (destination, objectPosition, pt, en, es, zh). Index NN is the 1-based position in the sorted folder listing.
PHOTOS = {
    # ---- Hero ----
    "N35-01": ("hero", "center 72%", "Turma de NR-35 em galpão de treinamento com torres metálicas e cordas", "NR-35 class in a training hall with metal towers and ropes", "Grupo de NR-35 en un galpón de capacitación con torres metálicas y cuerdas", "NR-35 培训厅内的学员，场内有金属塔架和绳索"),
    "N33-01": ("hero", "center 60%", "Instrutor orienta a turma de capacete amarelo, com folhas nas mãos, em sala de treinamento de espaço confinado", "Instructor briefs a class in yellow helmets holding sheets of paper in a confined-space training room", "Instructor orienta al grupo con casco amarillo y hojas en las manos en una sala de capacitación de espacios confinados", "教员向戴黄色头盔、手持资料的学员讲解，场地为受限空间培训室"),
    "BC-11": ("hero", "center 42%", "Três bombeiros civis de macacão vermelho e braços cruzados em área externa", "Three civilian firefighters in red coveralls with arms crossed outdoors", "Tres bomberos civiles con overol rojo y brazos cruzados al aire libre", "三名身穿红色连体服、双臂交叉的专职消防员站在户外"),
    "RA-11": ("hero", "center 38%", "Dois resgatistas de capacete e equipamento preto analisam uma prancheta antes da atividade", "Two rescuers in helmets and black gear review a clipboard before the activity", "Dos rescatistas con casco y equipo negro revisan una tabla de apuntes antes de la actividad", "两名戴头盔、身穿黑色装备的救援人员在行动前查看记录板"),
    # ---- NR-20 ----
    "BR-12": ("treinamentos/nr20", "center 40%", "Instrutor agachado manuseia um botijão de GLP com chama controlada, com a turma ao fundo", "Instructor crouching handles an LPG cylinder with a controlled flame, with the class in the background", "Instructor agachado manipula un balón de GLP con llama controlada, con el grupo al fondo", "教员蹲下操作带受控火焰的液化气罐，学员在后方"),
    "BR-09": ("treinamentos/nr20", "center 45%", "Instrutor de macacão laranja ajoelhado ao lado de um botijão de GLP com chama alta", "Instructor in an orange coverall kneeling beside an LPG cylinder with a tall flame", "Instructor con overol naranja arrodillado junto a un balón de GLP con llama alta", "身穿橙色连体服的教员跪在液化气罐旁，火焰较高"),
    # ---- NR-23 ----
    "BR-13": ("treinamentos/nr23", "center 45%", "Turma combate fogo em um tambor com extintores durante exercício ao ar livre", "Class fighting a fire in a drum with extinguishers during an outdoor exercise", "Grupo combate fuego en un tambor con extintores durante un ejercicio al aire libre", "学员在户外演练中使用灭火器扑灭桶内火焰"),
    "BR-07": ("treinamentos/nr23", "center 40%", "Brigadista com roupa de aproximação e viseira aciona um extintor de pó", "Brigade member in proximity gear and visor operating a dry-powder extinguisher", "Brigadista con ropa de aproximación y visor acciona un extintor de polvo", "身穿隔热服、戴面罩的消防队员操作干粉灭火器"),
    "BR-01": ("treinamentos/nr23", "center 50%", "Brigadista de capacete com viseira enrola uma linha de mangueira no gramado", "Brigade member in a helmet with visor rolling up a hose line on the grass", "Brigadista con casco y visor enrolla una línea de manguera en el césped", "戴头盔和面罩的消防队员在草地上卷收水带"),
    "BR-11": ("treinamentos/nr23", "center 45%", "Instrutor de uniforme vermelho ajusta o equipamento de um aluno com roupa de combate a incêndio", "Instructor in a red uniform adjusting a trainee's firefighting gear", "Instructor con uniforme rojo ajusta el equipo de un alumno con ropa de combate de incendios", "身穿红色制服的教员为学员整理灭火防护服"),
    "BR-02": ("treinamentos/nr23", "center 50%", "Turma de brigada em formação com macas de resgate, ao lado de uma torre de treinamento", "Brigade class in formation with rescue stretchers next to a training tower", "Grupo de brigada en formación con camillas de rescate junto a una torre de entrenamiento", "消防队员列队，携带救援担架，旁边是训练塔"),
    # ---- NR-33 ----
    "N33-16": ("treinamentos/nr33", "center 50%", "Profissional descendo por uma abertura de poço, com duto de ventilação amarelo", "Worker descending through a manhole opening with a yellow ventilation duct", "Profesional descendiendo por la abertura de un pozo, con ducto de ventilación amarillo", "人员沿井口下降，旁边是黄色通风管"),
    "N33-08": ("treinamentos/nr33", "center 45%", "Equipe de capacete amarelo opera um tripé de resgate em espaço confinado de treinamento", "Team in yellow helmets operating a rescue tripod in a confined-space training area", "Equipo con casco amarillo opera un trípode de rescate en un área de entrenamiento de espacios confinados", "戴黄色头盔的团队在受限空间训练区操作救援三脚架"),
    "N33-09": ("treinamentos/nr33", "center 50%", "Equipe monta um tripé de resgate sobre a abertura de um reservatório, em área externa", "Team setting up a rescue tripod over a tank opening outdoors", "Equipo monta un trípode de rescate sobre la abertura de un depósito, en exteriores", "团队在户外储罐口上方架设救援三脚架"),
    "N33-11": ("treinamentos/nr33", "center 55%", "Turma de macacão azul com cinturão ao lado de uma abertura com ventilador e duto", "Class in blue coveralls and harnesses beside an opening with a blower and duct", "Grupo con overol azul y arnés junto a una abertura con ventilador y ducto", "身穿蓝色连体服、系安全带的学员站在带风机和风管的井口旁"),
    "N33-14": ("treinamentos/nr33", "center 40%", "Trabalhadores de capacete conferem o duto de ventilação em uma abertura de reservatório", "Workers in helmets checking the ventilation duct at a tank opening", "Trabajadores con casco revisan el ducto de ventilación en la abertura de un depósito", "戴头盔的工人检查储罐口的通风管"),
    # ---- NR-35 ----
    "N35-02": ("treinamentos/nr35", "center 40%", "Alunos sobem por uma torre metálica de treinamento, com cordas e cinturão", "Trainees climbing a metal training tower with ropes and harnesses", "Alumnos suben por una torre metálica de entrenamiento con cuerdas y arnés", "学员系着安全带和绳索攀爬金属训练塔"),
    "N35-03": ("treinamentos/nr35", "center 45%", "Profissionais em corda na estrutura metálica; ao fundo, cintos pendurados em fileira", "Professionals on rope on the metal structure, with harnesses hanging in a row behind", "Profesionales en cuerda en la estructura metálica; al fondo, arneses colgados en fila", "人员在金属结构上使用绳索作业，后方整齐悬挂着安全带"),
    "N35-04": ("treinamentos/nr35", "center 40%", "Instrutor e aluno de cinturão e capacete em uma plataforma de treinamento", "Instructor and trainee in harnesses and helmets on a training platform", "Instructor y alumno con arnés y casco en una plataforma de entrenamiento", "教员和学员穿戴安全带与头盔站在训练平台上"),
    "N35-06": ("treinamentos/nr35", "center 40%", "Profissional ao alto da torre; embaixo, cintos organizados em suportes", "Professional at the top of the tower; below, harnesses organised on racks", "Profesional en lo alto de la torre; abajo, arneses organizados en soportes", "人员位于塔顶，下方的安全带整齐地挂在支架上"),
    "N35-10": ("treinamentos/nr35", "center 50%", "Descensores, mosquetões e conectores organizados sobre uma mesa", "Descenders, carabiners and connectors laid out on a table", "Descensores, mosquetones y conectores organizados sobre una mesa", "桌面上摆放的下降器、快挂和连接器"),
    # ---- APH ----
    "BR-04": ("treinamentos/aph", "center 45%", "Alunos ajoelhados ao redor de um manequim de RCP, com materiais de primeiros socorros", "Trainees kneeling around a CPR manikin with first-aid supplies", "Alumnos arrodillados alrededor de un maniquí de RCP con materiales de primeros auxilios", "学员跪在心肺复苏模型周围，旁边是急救用品"),
    "BR-08": ("treinamentos/aph", "center 40%", "Instrutor aplica uma atadura no braço de um participante em um estande de primeiros socorros", "Instructor bandaging a participant's arm at a first-aid stand", "Instructor aplica una venda en el brazo de un participante en un estand de primeros auxilios", "教员在急救展台为参与者的手臂包扎"),
    "BR-10": ("treinamentos/aph", "center 45%", "Instrutor de uniforme vermelho ajoelhado em demonstração de primeiros socorros diante de uma plateia", "Instructor in a red uniform kneeling during a first-aid demonstration in front of an audience", "Instructor con uniforme rojo arrodillado en una demostración de primeros auxilios ante el público", "身穿红色制服的教员跪姿向观众演示急救"),
    "BR-03": ("treinamentos/aph", "center 55%", "Turma uniformizada posa com macas de imobilização após o treinamento", "Uniformed class posing with immobilisation stretchers after the training", "Grupo uniformado posa con camillas de inmovilización tras la capacitación", "穿制服的学员在培训结束后与固定担架合影"),
    # ---- Bombeiro Civil ----
    "BC-12": ("treinamentos/bombeiro-civil", "center 35%", "Dois bombeiros civis de uniforme vermelho em frente a um banner da CONS.TREIN", "Two civilian firefighters in red uniforms in front of a CONS.TREIN banner", "Dos bomberos civiles con uniforme rojo frente a un banner de CONS.TREIN", "两名身穿红色制服的专职消防员站在 CONS.TREIN 展架前"),
    "BC-14": ("treinamentos/bombeiro-civil", "center 40%", "Bombeiro civil de óculos escuros e uniforme vermelho diante de um painel de bombeiro profissional", "Civilian firefighter in sunglasses and a red uniform in front of a firefighter backdrop", "Bombero civil con gafas de sol y uniforme rojo frente a un panel de bombero profesional", "戴墨镜、身穿红色制服的专职消防员站在消防主题背景板前"),
    "BC-13": ("treinamentos/bombeiro-civil", "center 55%", "Três bombeiros civis de uniforme vermelho em área industrial, com torres ao fundo", "Three civilian firefighters in red uniforms in an industrial area with towers behind", "Tres bomberos civiles con uniforme rojo en un área industrial, con torres al fondo", "三名身穿红色制服的专职消防员站在工业区，后方有塔架"),
    "BC-03": ("treinamentos/bombeiro-civil", "center 55%", "Alunos de roupa de combate a incêndio manejam uma mangueira com jato d'água", "Trainees in firefighting gear handling a hose with a water jet", "Alumnos con ropa de combate de incendios manejan una manguera con chorro de agua", "穿着灭火防护服的学员操作喷水水带"),
    "BC-09": ("treinamentos/bombeiro-civil", "center 45%", "Três bombeiros civis lado a lado em uma calçada, de uniforme vermelho", "Three civilian firefighters side by side on a pavement in red uniforms", "Tres bomberos civiles lado a lado en una acera, con uniforme rojo", "三名身穿红色制服的专职消防员并排站在人行道上"),
    # ---- RTO ----
    "RA-08": ("treinamentos/rto", "center 45%", "Socorrista com proteção respiratória prende uma vítima simulada em uma maca dentro de um tanque", "Rescuer with respiratory protection strapping a simulated victim onto a stretcher inside a tank", "Socorrista con protección respiratoria sujeta a una víctima simulada en una camilla dentro de un tanque", "佩戴呼吸防护的救援人员在罐体内将模拟伤员固定在担架上"),
    "RA-06": ("treinamentos/rto", "center 40%", "Socorrista de capacete amarelo e respirador fixa as cintas da maca", "Rescuer in a yellow helmet and respirator fastening the stretcher straps", "Socorrista con casco amarillo y respirador sujeta las correas de la camilla", "戴黄色头盔和呼吸器的救援人员固定担架绑带"),
    "RA-07": ("treinamentos/rto", "center 50%", "Visão pela abertura do tanque: socorrista atende uma vítima simulada deitada", "View through the tank opening: rescuer attending a simulated victim lying down", "Vista por la abertura del tanque: socorrista atiende a una víctima simulada acostada", "从罐口看进去：救援人员正在救治躺着的模拟伤员"),
    "RA-14": ("treinamentos/nr33", "center 55%", "Resgatista ao lado de um tripé sobre a abertura de um poço, em uma obra", "Rescuer beside a tripod over a well opening at a construction site", "Rescatista junto a un trípode sobre la abertura de un pozo, en una obra", "救援人员站在工地井口上方的三脚架旁"),
    "RA-03": ("treinamentos/rtc", "center 45%", "Resgate horizontal em uma estrutura, com a maca suspensa por cordas", "Horizontal rescue on a structure with the stretcher suspended by ropes", "Rescate horizontal en una estructura, con la camilla suspendida por cuerdas", "在结构上进行水平救援，担架由绳索悬吊"),
    # ---- RTC ----
    "RA-10": ("treinamentos/rtc", "center 35%", "Resgatista de capacete e equipamento preto explica a atividade com as mãos", "Rescuer in a helmet and black gear explaining the activity with hand gestures", "Rescatista con casco y equipo negro explica la actividad con las manos", "戴头盔、身穿黑色装备的救援人员用手势讲解任务"),
    "RA-05": ("treinamentos/rtc", "center 50%", "Equipe de resgate de preto posa diante de um banner Black Hawk Resgate", "Rescue team in black posing in front of a Black Hawk Resgate banner", "Equipo de rescate de negro posa frente a un banner de Black Hawk Resgate", "身穿黑色装备的救援团队在 Black Hawk Resgate 展架前合影"),
    "RA-09": ("treinamentos/rtc", "center 50%", "Resgatistas em corda conduzem um colega em uma estrutura vertical", "Rescuers on rope leading a colleague on a vertical structure", "Rescatistas en cuerda conducen a un compañero en una estructura vertical", "救援人员在垂直结构上通过绳索转运同伴"),
    "RA-01": ("treinamentos/rtc", "center 45%", "Resgatistas em corda em uma estrutura de treinamento com escadas", "Rescuers on rope in a training structure with ladders", "Rescatistas en cuerda en una estructura de entrenamiento con escaleras", "救援人员在带梯子的训练结构上使用绳索"),
    "RA-04": ("treinamentos/rtc", "center 45%", "Dois resgatistas de costas, de cinturão, observam a atividade em corda", "Two rescuers seen from behind, in harnesses, watching the rope activity", "Dos rescatistas de espaldas, con arnés, observan la actividad en cuerda", "两名背对镜头、系着安全带的救援人员观察绳索作业"),
    # ---- Projects ----
    "BR-05": ("projetos", "center 55%", "Turma de brigada posa com macas de resgate laranja em área aberta", "Brigade class posing with orange rescue stretchers in an open area", "Grupo de brigada posa con camillas de rescate naranjas en un área abierta", "消防队学员在开阔场地与橙色救援担架合影"),
    "N33-15": ("projetos", "center 50%", "Profissional de macacão laranja e lanterna de cabeça no interior de um grande equipamento cilíndrico", "Professional in an orange coverall and headlamp inside a large cylindrical piece of equipment", "Profesional con overol naranja y linterna frontal dentro de un gran equipo cilíndrico", "身穿橙色连体服、头戴头灯的人员位于大型圆筒形设备内"),
    "RA-02": ("projetos", "center 45%", "Resgate com maca em uma estrutura metálica, com equipe em cordas", "Stretcher rescue on a metal structure with a team on ropes", "Rescate con camilla en una estructura metálica, con equipo en cuerdas", "金属结构上的担架救援，团队使用绳索"),
    "N35-08": ("projetos", "center 50%", "Aula teórica: turma de macacão azul assiste a uma apresentação em sala", "Theory class: trainees in blue coveralls watching a presentation in a classroom", "Clase teórica: grupo con overol azul asiste a una presentación en una sala", "理论课：身穿蓝色连体服的学员在教室观看讲解"),
    "BC-10": ("projetos", "center 40%", "Três bombeiros civis uniformizados diante de um estande com a marca CONS.TREIN", "Three uniformed civilian firefighters in front of a CONS.TREIN stand", "Tres bomberos civiles uniformados frente a un estand con la marca CONS.TREIN", "三名穿制服的专职消防员站在 CONS.TREIN 展台前"),
    "N33-06": ("projetos", "center 50%", "Equipe com EPI e equipamentos de corda em pé ao lado de um manequim deitado, em galpão de treinamento", "Team with PPE and rope gear standing beside a manikin lying down in a training hall", "Equipo con EPP y equipos de cuerda junto a un maniquí acostado, en un galpón de entrenamiento", "穿戴防护装备和绳索装备的团队站在训练厅内躺着的模型旁"),
}

# Videos: id -> (prefix, file stem, start, duration, label pt/en/es/zh, section).
VIDEOS = {
    "V-BR-07": ("BR", "14.09.07", 0.3, 8.4, ("Turma combate fogo em um tambor com extintores", "Class putting out a drum fire with extinguishers", "Grupo apaga el fuego de un tambor con extintores", "学员使用灭火器扑灭桶内火焰")),
    "V-BR-08": ("BR", "14.09.08", 1.0, 9.0, ("Tambor em chamas com coluna de fumaça, em área aberta", "Drum fire with a column of smoke in an open area", "Tambor en llamas con columna de humo, en un área abierta", "开阔场地中的燃烧油桶与烟柱")),
    "V-BR-17": ("BR", "14.09.17.mp4", 0.0, 11.0, ("Fogo em tambor visto de perto durante o exercício", "Close view of a drum fire during the exercise", "Fuego en tambor visto de cerca durante el ejercicio", "演练中近距离拍摄的桶内火焰")),
}

# Reasons for files that are not published (everything else not listed in PHOTOS/VIDEOS is "reserva").
REASONS = {
    "BR-18": "vídeo praticamente escuro; sem conteúdo identificável",
    "BR-19": "vídeo desfocado com tom alaranjado; qualidade insuficiente",
    "BR-15": "duplicado do vídeo BR-15 em BOMBEIRO CIVIL (mesmo arquivo) e muito curto (3 s)",
    "BR-17": "mesmo arquivo do vídeo da pasta BOMBEIRO CIVIL (14.27.33)",
    "BC-15": "arquivo idêntico ao da pasta BRIGADA (14.09.06)",
    "BC-16": "arquivo idêntico ao da pasta BRIGADA (14.09.08)",
    "N35-12": "vídeo editado em aplicativo com marca d'água (CapCut) e cenas desconexas",
    "RA-17": "vídeo gravado dentro de um carro; não representa treinamento",
    "N35-11": "autorretrato em fachada; enquadramento de baixa resolução (648x1152)",
    "N33-17": "arquivo idêntico a RA-14 (2) (duplicado)",
}
VIDEO_FILES = {"BC": ["14.05.10", "14.27.33"], "BR": ["14.09.06", "14.09.07", "14.09.08", "14.09.17 (1)", "14.09.17 (2)", "14.09.17"], "N35": ["14.26.16"], "RA": ["14.14.05"]}


def run(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(OUT)
    inventory = {"photos": {}, "videos": {}}
    index = {}  # id -> (prefix, folder, filename)
    all_rows = []
    for prefix in FOLDERS:
        folder, files = listing(prefix)
        for n, name in enumerate(files, 1):
            index[f"{prefix}-{n:02d}"] = (prefix, folder, name)
    for pid, (dest, pos, pt, en, es, zh) in PHOTOS.items():
        prefix, folder, name = index[pid]
        src = os.path.join(folder, name)
        img = Image.open(src).convert("RGB")
        w, h = img.size
        os.makedirs(os.path.join(OUT, dest), exist_ok=True)
        rel = f"/media/{dest}/{pid.lower()}.webp"
        img.save(os.path.join(ROOT, "public", rel.lstrip("/")), "WEBP", quality=86, method=6)
        inventory["photos"][pid] = {
            "src": rel, "width": w, "height": h, "objectPosition": pos,
            "alt": {"pt": pt, "en": en, "es": es, "zh": zh},
            "original": os.path.relpath(src, ROOT), "bytes": os.path.getsize(os.path.join(ROOT, "public", rel.lstrip("/"))),
        }
    for vid, (prefix, stem, start, dur, label) in VIDEOS.items():
        folder, files = listing(prefix)
        name = next(f for f in files if stem in f and f.endswith(".mp4") and (stem.endswith(".mp4") is False or True))
        if stem == "14.09.17.mp4":
            name = next(f for f in files if f.endswith("14.09.17.mp4"))
        src = os.path.join(folder, name)
        os.makedirs(os.path.join(OUT, "hero", "videos"), exist_ok=True)
        os.makedirs(os.path.join(OUT, "hero", "posters"), exist_ok=True)
        mp4 = f"/media/hero/videos/{vid.lower()}.mp4"
        poster = f"/media/hero/posters/{vid.lower()}.webp"
        run(["ffmpeg", "-y", "-ss", str(start), "-t", str(dur), "-i", src, "-an", "-c:v", "libx264", "-crf", "23", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", os.path.join(ROOT, "public", mp4.lstrip("/"))])
        tmp = os.path.join(OUT, "poster.png")
        run(["ffmpeg", "-y", "-ss", str(start + 0.4), "-i", src, "-frames:v", "1", tmp])
        im = Image.open(tmp).convert("RGB")
        im.save(os.path.join(ROOT, "public", poster.lstrip("/")), "WEBP", quality=86, method=6)
        os.remove(tmp)
        probe = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "json", os.path.join(ROOT, "public", mp4.lstrip("/"))], capture_output=True, text=True).stdout)["streams"][0]
        inventory["videos"][vid] = {
            "src": mp4, "poster": poster, "width": probe["width"], "height": probe["height"], "duration": dur,
            "alt": dict(zip(["pt", "en", "es", "zh"], label)), "original": os.path.relpath(src, ROOT),
            "bytes": os.path.getsize(os.path.join(ROOT, "public", mp4.lstrip("/"))),
        }
    os.makedirs(os.path.join(ROOT, "src", "shared", "media"), exist_ok=True)
    with open(os.path.join(ROOT, "src", "shared", "media", "inventory.json"), "w") as f:
        json.dump(inventory, f, ensure_ascii=False, indent=1)
    # Full inventory document: every file in the archive, published or not.
    used = set(PHOTOS)
    lines = ["# Inventário do acervo CONSTREIN.zip", "", "Gerado por `scripts/build-media.py`. Originais em `acervo/original/` (não alterados).", "",
             "| ID | Pasta | Arquivo original | Tipo | Dimensões | Categoria | Uso no site |", "|---|---|---|---|---|---|---|"]
    for pid, (prefix, folder, name) in index.items():
        if name.endswith(".mp4"):
            continue
        w, h = Image.open(os.path.join(folder, name)).size
        if pid in used:
            use = f"Publicada em `{inventory['photos'][pid]['src']}` ({PHOTOS[pid][0]})"
        else:
            use = "Reserva — " + REASONS.get(pid, "qualidade ou composição inferior a alternativas já usadas")
        lines.append(f"| {pid} | {os.path.basename(folder)} | {name.replace('WhatsApp Image 2026-12-17 at ', '')} | foto | {w}×{h} | {SECTION_NAME[prefix]} | {use} |")
    n = 0
    for prefix, stems in VIDEO_FILES.items():
        folder, _ = listing(prefix)
        for stem in stems:
            n += 1
            name = f"WhatsApp Video 2026-12-17 at {stem}.mp4"
            p = os.path.join(folder, name)
            j = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:stream_side_data=rotation:format=duration", "-of", "json", p], capture_output=True, text=True).stdout)
            s = j["streams"][0]
            rot = abs(int(s.get("side_data_list", [{}])[0].get("rotation", 0))) if s.get("side_data_list") else 0
            wh = (s["height"], s["width"]) if rot in (90, 270) else (s["width"], s["height"])
            vid_use = next((f"Publicado como `{v['src']}` (hero)" for k, v in inventory["videos"].items() if v["original"].endswith(name)), None)
            if not vid_use:
                key = {"BC": {"14.05.10": "BR-15", "14.27.33": "BR-17"}}.get(prefix, {}).get(stem)
                vid_use = "Reserva — " + ("arquivo idêntico a vídeo da pasta BRIGADA" if key else {"14.09.06": "muito curto (3 s), mesmo conteúdo de outro vídeo", "14.09.17 (1)": "cena quase totalmente escura", "14.09.17 (2)": "desfocado e alaranjado", "14.26.16": "editado com marca d'água de aplicativo", "14.14.05": "gravado dentro de um carro"}.get(stem, "não utilizado"))
            lines.append(f"| V{n:02d} | {os.path.basename(folder)} | {name.replace('WhatsApp Video 2026-12-17 at ', '')} | vídeo | {wh[0]}×{wh[1]} ({float(j['format']['duration']):.1f} s) | {SECTION_NAME[prefix]} | {vid_use} |")
    with open(os.path.join(ROOT, "docs", "media-inventory.md"), "w") as f:
        f.write("\n".join(lines) + "\n")
    print(len(PHOTOS), "photos,", len(VIDEOS), "videos published")


if __name__ == "__main__":
    main()
