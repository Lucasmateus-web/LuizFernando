// EN / ES / ZH copy for the editorial content (trainings, projects and section text).
// Brazilian NR identifiers and brand names stay unchanged.
type Row = readonly [pt: string, en: string, es: string, zh: string]

import { projects } from "./projects"
import { allMedia } from "@/shared/media/media"
import { trainings } from "./trainings"

type Copy = readonly [en: string, es: string, zh: string]

const trainingCopy: readonly (readonly Copy[])[] = [
  // NR-20: alt, name, summary, objective, topics x4, context
  [
    ["Instructor in a red uniform and a trainee in a yellow helmet handle a gas cylinder with a controlled flame while the class watches", "Instructor con uniforme rojo y alumno con casco amarillo manipulan un balón de GLP con llama controlada mientras el grupo observa", "身穿红色制服的教员和戴黄色头盔的学员在学员们的注视下操作带受控火焰的液化气罐"],
    ["Safety and health with flammables and combustibles", "Seguridad y salud con inflamables y combustibles", "易燃与可燃物的安全与健康"],
    ["Fire and explosion risks in work with flammable liquids and gases, with a hands-on LPG and controlled-fire demonstration.", "Riesgos de incendio y explosión en actividades con líquidos y gases inflamables, con demostración práctica de GLP y fuego controlado.", "涉及易燃液体和气体作业的火灾与爆炸风险，含液化气与受控火焰的实操演示。"],
    ["Prepare workers to recognise fire and explosion risks and act correctly when handling flammables and combustibles.", "Preparar al trabajador para reconocer los riesgos de incendio y explosión y actuar correctamente con inflamables y combustibles.", "使工人能够识别火灾和爆炸风险，并在接触易燃与可燃物时正确操作。"],
    ["Properties and risks of flammable liquids and gases", "Propiedades y riesgos de líquidos y gases inflamables", "易燃液体和气体的性质与风险"],
    ["Ignition sources and classified areas", "Fuentes de ignición y áreas clasificadas", "点火源与危险区域分类"],
    ["Work procedures and protective equipment", "Procedimientos de trabajo y equipos de protección", "作业程序与防护装备"],
    ["Response to leaks and incipient fires", "Respuesta a fugas y a conatos de incendio", "泄漏与初起火灾的应对"],
    ["For companies that store, transport or handle flammables and combustibles. The practical part uses LPG with a controlled flame.", "Para empresas que almacenan, transportan o manipulan inflamables y combustibles. La parte práctica usa GLP con llama controlada.", "适用于储存、运输或处理易燃与可燃物的企业。实操部分使用带受控火焰的液化气。"],
  ],
  // NR-23
  [
    ["Firefighter in a red uniform kneeling beside a hose line laid on the ground, with the class behind", "Brigadista con uniforme rojo arrodillado junto a una línea de manguera en el suelo, con el grupo al fondo", "身穿红色制服的消防员跪在铺在地上的水带旁，学员在身后"],
    ["Fire protection and emergency brigade", "Protección contra incendios y brigada de emergencia", "消防与应急队伍"],
    ["Prevention, use of extinguishers and hoses, and coordinated brigade action in the first minutes of a fire.", "Prevención, uso de extintores y mangueras y actuación coordinada de la brigada en los primeros minutos de un incendio.", "预防、灭火器与水带的使用，以及火灾最初几分钟内消防队伍的协同行动。"],
    ["Enable the team to prevent fires, fight incipient fires and lead a safe evacuation.", "Capacitar al equipo para prevenir incendios, combatir conatos y conducir la evacuación segura.", "使团队能够预防火灾、扑救初起火灾并有序疏散。"],
    ["Fire theory, fire classes and extinguishing agents", "Teoría del fuego, clases de incendio y agentes extintores", "火灾原理、火灾分类与灭火剂"],
    ["Using extinguishers and handling a hose line", "Uso de extintores y manejo de línea de manguera", "灭火器的使用与水带操作"],
    ["Positioning, communication and role assignment in the brigade", "Posicionamiento, comunicación y reparto de funciones en la brigada", "队伍的站位、沟通与分工"],
    ["Alarm, escape route and area evacuation", "Alarma, ruta de escape y evacuación del área", "报警、逃生路线与撤离"],
    ["The training takes into account the structure and emergency plan of the client company.", "La capacitación considera la estructura y el plan de emergencia de la empresa contratante.", "培训会结合客户企业的场所结构与应急预案。"],
  ],
  // NR-33
  [
    ["Silhouette of a worker with breathing apparatus crouching inside a circular pipe", "Silueta de un profesional con equipo de respiración autónoma agachado dentro de una tubería circular", "佩戴呼吸器的工作人员在圆形管道内蹲伏的剪影"],
    ["Workers and supervisors in confined spaces", "Trabajadores y supervisores en espacios confinados", "受限空间作业人员与监督员"],
    ["Recognising environmental risks, access control and monitoring before and during entry into confined spaces.", "Reconocimiento de los riesgos del ambiente, control de acceso y monitoreo antes y durante la entrada en espacios confinados.", "进入受限空间前后的环境风险识别、出入控制与监测。"],
    ["Train workers, attendants and supervisors to enter and run activities in confined spaces with risks under control.", "Formar trabajadores, vigías y supervisores para entrar y conducir actividades en espacios confinados con los riesgos controlados.", "培养作业人员、监护人和监督员，使其能够在风险可控的情况下进入并开展受限空间作业。"],
    ["Identifying confined spaces and their risks", "Identificación de espacios confinados y sus riesgos", "受限空间及其风险的识别"],
    ["Entry and work permit", "Permiso de entrada y trabajo", "进入与作业许可"],
    ["Atmospheric monitoring, ventilation and respiratory protection", "Monitoreo de la atmósfera, ventilación y protección respiratoria", "大气监测、通风与呼吸防护"],
    ["Roles of each team member, communication and emergencies", "Funciones de cada integrante, comunicación y emergencias", "各成员职责、沟通与应急"],
    ["For tanks, ducts, galleries, boilers and other places with restricted access and poor ventilation.", "Para tanques, ductos, galerías, calderas y otros lugares de acceso restringido y ventilación deficiente.", "适用于储罐、管道、廊道、锅炉等出入受限且通风不良的场所。"],
  ],
  // NR-35
  [
    ["Professional in a red uniform suspended on an inclined rope with the city of Recife in the background", "Profesional con uniforme rojo suspendido en una cuerda inclinada, con la ciudad de Recife al fondo", "身穿红色制服的人员悬挂在斜拉绳索上，背景是累西腓市景"],
    ["Workers and supervisors in work at height", "Trabajadores y supervisores en trabajo en altura", "高处作业人员与监督员"],
    ["Planning and carrying out work above 2 metres, with risk analysis, anchorage and fall protection equipment.", "Planificación y ejecución de trabajo a más de 2 metros, con análisis de riesgo, anclaje y equipos contra caídas.", "2米以上作业的计划与实施，包括风险分析、锚点和防坠装备。"],
    ["Enable people to carry out and supervise work at height with fall risk under control.", "Capacitar para ejecutar y supervisar actividades en altura con el riesgo de caída controlado.", "使人员能够在坠落风险可控的情况下实施并监督高处作业。"],
    ["Risk analysis and work permit", "Análisis de riesgo y permiso de trabajo", "风险分析与作业许可"],
    ["Anchorage systems and lifelines", "Sistemas de anclaje y líneas de vida", "锚固系统与生命线"],
    ["Inspection and use of harness, lanyard and fall arrester", "Inspección y uso de arnés, eslinga y freno de caídas", "安全带、缓冲绳与防坠器的检查和使用"],
    ["Emergency and rescue procedures", "Procedimientos de emergencia y rescate", "应急与救援程序"],
    ["For work on façades, roofs, metal structures and scaffolding. Includes practice moving and positioning on rope.", "Para trabajos en fachadas, techos, estructuras metálicas y andamios. Incluye práctica de movimiento y posicionamiento en cuerda.", "适用于外墙、屋顶、金属结构和脚手架作业。包含绳索移动与定位的实操。"],
  ],
  // APH
  [
    ["Rescuer in a yellow helmet and breathing equipment strapping a simulated victim to a stretcher inside a tank", "Socorrista con casco amarillo y equipo de respiración sujetando a una víctima simulada a una camilla dentro de un tanque", "戴黄色头盔和呼吸装备的救援人员在罐体内将模拟伤员固定在担架上"],
    ["Pre-hospital care", "Atención prehospitalaria", "院前急救"],
    ["Assessing the victim, resuscitation, dressings and immobilisation, with manikin practice and simulations with the class.", "Evaluación de la víctima, reanimación, curas e inmovilización, con práctica en maniquí y en simulacros con el grupo.", "伤员评估、心肺复苏、包扎与固定，包含模型练习和课堂模拟演练。"],
    ["Prepare the team to give first care until specialised help arrives.", "Preparar al equipo para prestar la primera atención hasta la llegada del socorro especializado.", "使团队能够在专业救援到达前提供初步救治。"],
    ["Scene safety and primary assessment", "Seguridad de la escena y evaluación primaria", "现场安全与初步评估"],
    ["Bleeding control and cardiopulmonary resuscitation", "Control de hemorragias y reanimación cardiopulmonar", "止血与心肺复苏"],
    ["Immobilisation and transport of victims", "Inmovilización y transporte de víctimas", "伤员的固定与转运"],
    ["Manikin CPR practice and care simulations", "Práctica de RCP en maniquí y simulacros de atención", "心肺复苏模型练习与救治模拟"],
    ["Manikin CPR practice, dressings and stretcher immobilisation, in simulations with the class.", "Práctica de RCP en maniquí, curas e inmovilización en camilla, en simulacros con el grupo.", "使用模型进行心肺复苏练习、包扎和担架固定，并与课堂一起进行模拟演练。"],
  ],
  // BC
  [
    ["Luiz Fernando in an orange uniform and rescue helmet, arms crossed", "Luiz Fernando con uniforme naranja y casco de rescate, con los brazos cruzados", "Luiz Fernando 身穿橙色制服、头戴救援头盔，双臂交叉"],
    ["Civilian firefighter", "Bombero civil", "专职消防员"],
    ["Training to work in fire prevention and firefighting, first aid and rescue in buildings and companies.", "Formación para actuar en la prevención y el combate de incendios, en primeros auxilios y en salvamento en edificaciones y empresas.", "面向建筑物和企业的防火灭火、急救与救援培训。"],
    ["Prepare the professional for fire prevention, firefighting and initial response to emergencies.", "Formar al profesional para la prevención, el combate de incendios y la atención inicial de emergencias.", "培养能够开展防火、灭火和应急初期处置的专业人员。"],
    ["Fire prevention and firefighting", "Prevención y combate de incendios", "防火与灭火"],
    ["First aid", "Primeros auxilios", "急救"],
    ["Basics of rescue and evacuation", "Nociones de salvamento y evacuación", "救援与疏散基础"],
    ["Professional conduct, communication and shift routine", "Conducta profesional, comunicación y rutina de guardia", "职业操守、沟通与值班流程"],
    ["For those who work, or intend to work, as civilian firefighters in buildings and companies.", "Para quien trabaja o pretende trabajar como bombero civil en edificaciones y empresas.", "适用于在建筑物和企业中从事或打算从事专职消防员工作的人员。"],
  ],
  // RTO
  [
    ["Rescuer in a yellow helmet and respiratory protection securing a simulated victim on a stretcher inside a tank", "Socorrista con casco amarillo y protección respiratoria asegurando a una víctima simulada en una camilla dentro de un tanque", "戴黄色头盔和呼吸防护的救援人员在罐体内固定担架上的模拟伤员"],
    ["Operational technical rescue", "Rescate técnico operacional", "技术救援作业"],
    ["Removing victims from restricted areas with stretcher, ropes and rescue equipment, with defined command and communication.", "Retirada de víctimas en áreas restringidas con camilla, cuerdas y equipos de rescate, con mando y comunicación definidos.", "使用担架、绳索和救援装备从受限区域转移伤员，指挥与沟通明确。"],
    ["Enable teams to plan and carry out rescues in hard-to-reach places.", "Capacitar equipos para planificar y ejecutar rescates en lugares de difícil acceso.", "使团队能够计划并实施难以到达场所的救援。"],
    ["Setting up rope systems and anchors", "Montaje de sistemas de cuerdas y anclajes", "绳索系统与锚点的搭建"],
    ["Packaging the victim on a stretcher", "Acondicionamiento de la víctima en camilla", "伤员在担架上的固定"],
    ["Command and communication during the operation", "Mando y comunicación durante la operación", "行动中的指挥与沟通"],
    ["Use of respiratory protection in restricted environments", "Uso de protección respiratoria en ambientes restringidos", "受限环境中呼吸防护的使用"],
    ["Applicable to confined spaces, elevated structures and other restricted-access areas.", "Aplicable a espacios confinados, estructuras elevadas y otras áreas de acceso restringido.", "适用于受限空间、高处结构及其他出入受限区域。"],
  ],
  // RTC
  [
    ["Two rescuers in black gear talking, one holding a clipboard, before starting the operation", "Dos rescatistas con equipo negro conversan, uno con una tabla de apuntes, antes de iniciar la operación", "两名身穿黑色装备的救援人员在行动开始前交谈，其中一人拿着记录板"],
    ["Rescue plan for work at height and confined spaces", "Plan de rescate para trabajo en altura y espacios confinados", "高处与受限空间作业的救援预案"],
    ["Rescue planning: site analysis, equipment checks and role assignment before the operation.", "Planificación del rescate: análisis del lugar, revisión de equipos y definición de funciones antes de la operación.", "救援规划：行动前的现场分析、装备检查与分工。"],
    ["Draw up and practise the rescue plan needed for work at height and in confined spaces.", "Elaborar y practicar el plan de rescate necesario para actividades en altura y en espacios confinados.", "制定并演练高处和受限空间作业所需的救援预案。"],
    ["Analysis of the scene and operation risks", "Análisis del escenario y de los riesgos de la operación", "现场与行动风险分析"],
    ["Sizing the team and equipment", "Dimensionamiento del equipo y de los recursos", "团队与装备的配置"],
    ["Briefing, role assignment and communication", "Briefing, definición de funciones y comunicación", "任务简报、分工与沟通"],
    ["Equipment checks and simulation", "Revisión de equipos y simulacro", "装备检查与模拟演练"],
    ["The plan is built before the activity and tested in an exercise with the rescue team.", "El plan se elabora antes de la actividad y se prueba en un ejercicio con el equipo de rescate.", "预案在作业前制定，并通过救援团队的演练进行检验。"],
  ],
]

// Per project (alt text comes from the media inventory): title, category, eyebrow, summary, description, 3 highlights.
const projectCopy: readonly (readonly Copy[])[] = [
  [
    ["Brigade class with rescue stretchers", "Grupo de brigada con camillas de rescate", "携带救援担架的消防队学员"],
    ["Brigade", "Brigada", "消防队"],
    ["Class photo", "Foto de grupo", "集体照"],
    ["Uniformed class posing with orange rescue stretchers in an open area.", "Grupo uniformado posa con camillas de rescate naranjas en un área abierta.", "穿制服的学员在开阔场地与橙色救援担架合影。"],
    ["The class is gathered in an open area, in firefighting gear and helmets, with orange rescue stretchers in front. It is the group photo of a brigade activity.", "El grupo está reunido en un área abierta, con ropa de combate de incendios y cascos, y camillas de rescate naranjas al frente. Es la foto de grupo de una actividad de brigada.", "学员们在开阔场地集合，身穿灭火防护服、头戴头盔，前方摆放着橙色救援担架。这是一次消防队活动的集体照。"],
    ["Firefighting gear and helmets", "Ropa de combate de incendios y cascos", "灭火防护服与头盔"],
    ["Rescue stretchers used in the activity", "Camillas de rescate usadas en la actividad", "活动中使用的救援担架"],
    ["Class gathered outdoors", "Grupo reunido al aire libre", "学员在户外集合"],
  ],
  [
    ["Activity inside cylindrical industrial equipment", "Actividad en equipo industrial cilíndrico", "圆筒形工业设备内的作业"],
    ["Confined space", "Espacio confinado", "受限空间"],
    ["Industrial environment", "Ambiente industrial", "工业环境"],
    ["Professional in an orange coverall and headlamp inside large equipment.", "Profesional con overol naranja y linterna frontal dentro de un equipo de gran porte.", "身穿橙色连体服、头戴头灯的人员位于大型设备内部。"],
    ["The professional, in an orange coverall and headlamp, is inside cylindrical equipment with restricted access and little light. It is the kind of environment covered by NR-33, where entry depends on a permit, monitoring and an emergency plan.", "El profesional, con overol naranja y linterna frontal, está dentro de un equipo cilíndrico de acceso restringido y poca luz. Es el tipo de ambiente que trata la NR-33, donde la entrada depende de permiso, monitoreo y plan de emergencia.", "这名人员身穿橙色连体服、头戴头灯，位于出入受限、光线不足的圆筒形设备内。这正是NR-33所涉及的环境类型，进入需要许可、监测和应急预案。"],
    ["Restricted access and own lighting", "Acceso restringido e iluminación propia", "出入受限并自备照明"],
    ["Entry permit and environment monitoring", "Permiso de entrada y monitoreo del ambiente", "进入许可与环境监测"],
    ["Emergency plan defined before entry", "Plan de emergencia definido antes de la entrada", "进入前确定应急预案"],
  ],
  [
    ["Stretcher rescue on a metal structure", "Rescate con camilla en estructura metálica", "金属结构上的担架救援"],
    ["Technical rescue", "Rescate técnico", "技术救援"],
    ["Simulation", "Simulacro", "模拟演练"],
    ["Team on ropes during a rescue exercise on a metal structure.", "Equipo en cuerdas durante un ejercicio de rescate en una estructura metálica.", "团队在金属结构上通过绳索进行救援演练。"],
    ["Exercise on a metal structure, with one professional positioned horizontally on the system and others on ropes around. This kind of manoeuvre requires communication and coordination to move the victim with stability.", "Ejercicio en una estructura metálica, con un profesional en posición horizontal sobre el sistema y otros en cuerdas alrededor. Este tipo de maniobra exige comunicación y coordinación para mover a la víctima con estabilidad.", "在金属结构上进行的演练：一名人员水平躺在系统上，其他人在周围使用绳索。这类操作需要沟通与协调，才能平稳地转移伤员。"],
    ["Professional positioned horizontally", "Profesional en posición horizontal", "人员水平放置"],
    ["Team working on ropes", "Equipo trabajando en cuerdas", "团队使用绳索作业"],
    ["Coordination to move the victim with stability", "Coordinación para mover a la víctima con estabilidad", "协调配合，平稳转移伤员"],
  ],
  [
    ["Classroom theory session", "Aula teórica en sala", "课堂理论课"],
    ["NR-35", "NR-35", "NR-35"],
    ["Theory session", "Parte teórica", "理论部分"],
    ["Class in blue coveralls watching the instructor's presentation in a classroom.", "Grupo con overol azul asiste a la presentación del instructor en el aula.", "身穿蓝色连体服的学员在教室观看教员讲解。"],
    ["The class in blue coveralls attends the theory session in a room with a projector and whiteboard. At this stage the instructor presents the concepts and procedures of the course.", "El grupo con overol azul asiste a la parte teórica en una sala con proyector y pizarra. En esta etapa, el instructor presenta los conceptos y procedimientos de la capacitación.", "身穿蓝色连体服的学员在配有投影仪和白板的教室听理论课。在这一阶段，教员讲解培训的概念和程序。"],
    ["Classroom with a projector", "Sala de aula con proyector", "配有投影仪的教室"],
    ["Uniformed class", "Grupo uniformado", "穿制服的学员"],
    ["Presentation of concepts and procedures", "Presentación de conceptos y procedimientos", "概念与程序讲解"],
  ],
  [
    ["Civilian firefighters at a CONS.TREIN stand", "Bomberos civiles en un estand de CONS.TREIN", "CONS.TREIN 展台前的专职消防员"],
    ["Civilian firefighter", "Bombero civil", "专职消防员"],
    ["Team", "Equipo", "团队"],
    ["Three uniformed civilian firefighters in front of a stand with the CONS.TREIN brand.", "Tres bomberos civiles uniformados frente a un estand con la marca CONS.TREIN.", "三名穿制服的专职消防员站在带有 CONS.TREIN 标识的展台前。"],
    ["Three civilian firefighters, in helmets and red uniforms, pose in front of the panel of a CONS.TREIN stand, which carries the brand and information about the services.", "Tres bomberos civiles, con casco y uniforme rojo, posan frente al panel de un estand de CONS.TREIN, que muestra la marca e información sobre los servicios.", "三名头戴头盔、身穿红色制服的专职消防员站在 CONS.TREIN 展台背板前，背板上有品牌标识和服务信息。"],
    ["Civilian firefighter uniform and helmet", "Uniforme y casco de bombero civil", "专职消防员制服与头盔"],
    ["CONS.TREIN brand identification", "Identificación de la marca CONS.TREIN", "CONS.TREIN 品牌标识"],
    ["Uniformed, identified team", "Equipo uniformado e identificado", "统一着装、身份清晰的团队"],
  ],
  [
    ["Team with PPE in a training hall", "Equipo con EPP en un galpón de entrenamiento", "训练厅内穿戴防护装备的团队"],
    ["NR-33", "NR-33", "NR-33"],
    ["Hands-on training", "Entrenamiento práctico", "实操培训"],
    ["Team with protective and rope equipment standing beside a manikin lying down.", "Equipo con equipos de protección y de cuerda junto a un maniquí acostado.", "穿戴防护和绳索装备的团队站在躺着的模型旁。"],
    ["The team poses in the training hall, with helmets, harnesses and rope equipment, beside a manikin lying on the floor. The manikin stands in for the victim in rescue exercises.", "El equipo posa en el galpón de entrenamiento, con cascos, arneses y equipos de cuerda, junto a un maniquí acostado en el suelo. El maniquí se usa para simular a la víctima en los ejercicios de rescate.", "团队在训练厅内合影，佩戴头盔、安全带和绳索装备，旁边是躺在地上的模型。该模型在救援演练中用来模拟伤员。"],
    ["Protective and rope equipment", "Equipos de protección y de cuerda", "防护与绳索装备"],
    ["Manikin to simulate the victim", "Maniquí para simular a la víctima", "用于模拟伤员的模型"],
    ["Training in a covered hall", "Entrenamiento en galpón cubierto", "在室内训练厅培训"],
  ],
]

const rows: Row[] = [
  ["Treinamentos com", "Training with", "Capacitación con", "培训结合"],
  ["prática de campo", "field practice", "práctica de campo", "现场实操"],
  ["Cada capacitação traz o objetivo, o conteúdo trabalhado e o contexto de aplicação.", "Each course lists its objective, the content covered and where it applies.", "Cada capacitación indica su objetivo, el contenido trabajado y el contexto de aplicación.", "每门课程都列出了目标、培训内容和适用场景。"],
  ["Pausar apresentação", "Pause presentation", "Pausar presentación", "暂停展示"],
  ["Retomar apresentação", "Resume presentation", "Reanudar presentación", "继续展示"],
  ["Cenas da apresentação", "Presentation scenes", "Escenas de la presentación", "展示场景"],
  ["Fotos do treinamento", "Training photos", "Fotos de la capacitación", "培训照片"],
  [
    "Vista de dentro de uma tubulação: socorrista com equipamento de respiração autônoma no fundo do duto",
    "View from inside a pipe: a rescuer with breathing apparatus at the far end of the duct",
    "Vista desde el interior de una tubería: socorrista con equipo de respiración autónoma al fondo del ducto",
    "管道内部视角：佩戴呼吸器的救援人员位于管道深处",
  ],
  [
    "Resgatista de capacete e equipamento preto durante atividade de resgate, com outros profissionais ao fundo",
    "Rescuer in a helmet and black gear during a rescue activity, with other professionals in the background",
    "Rescatista con casco y equipo negro durante una actividad de rescate, con otros profesionales al fondo",
    "头戴头盔、身穿黑色装备的救援人员在救援活动中，背景还有其他人员",
  ],
  [
    "Luiz Fernando de jaleco branco e estetoscópio, de braços cruzados",
    "Luiz Fernando in a white coat and stethoscope, arms crossed",
    "Luiz Fernando con bata blanca y estetoscopio, con los brazos cruzados",
    "Luiz Fernando 身穿白大褂、佩戴听诊器，双臂交叉",
  ],
  ["Ver detalhes", "View details", "Ver detalles", "查看详情"],
  ["Detalhes do treinamento", "Training details", "Detalles de la capacitación", "培训详情"],
  ["Anterior", "Previous", "Anterior", "上一个"],
  ["Próximo", "Next", "Siguiente", "下一个"],
  ["Escolha um treinamento para ver o objetivo, o conteúdo trabalhado e o contexto de aplicação.", "Choose a training to see its objective, the content covered and where it applies.", "Elija una capacitación para ver su objetivo, el contenido trabajado y el contexto de aplicación.", "选择一门培训，查看其目标、培训内容和适用场景。"],
  ["Objetivo", "Objective", "Objetivo", "目标"],
  ["O que é trabalhado", "What is covered", "Qué se trabaja", "培训内容"],
  ["Contexto prático", "Practical context", "Contexto práctico", "实际应用"],
  ["Treinamento de segurança", "Safety training", "Capacitación en seguridad", "安全培训"],
  ["feito em campo", "done in the field", "hecha en campo", "现场实操"],
  [
    "Treinamentos de NR-20, NR-23, NR-33 e NR-35, brigada de incêndio, APH e resgate técnico para empresas, com instrutor bombeiro civil e técnico em segurança do trabalho.",
    "NR-20, NR-23, NR-33 and NR-35 training, fire brigade, pre-hospital care and technical rescue for companies, led by an instructor who is a civilian firefighter and occupational safety technician.",
    "Capacitaciones de NR-20, NR-23, NR-33 y NR-35, brigada de incendios, atención prehospitalaria y rescate técnico para empresas, con un instructor bombero civil y técnico en seguridad laboral.",
    "面向企业的 NR-20、NR-23、NR-33 和 NR-35 培训、消防队伍、院前急救与技术救援，由专职消防员兼职业安全技术员授课。",
  ],
  ["Bombeiro civil e", "Civilian firefighter and", "Bombero civil e", "专职消防员兼"],
  ["instrutor de segurança", "safety instructor", "instructor de seguridad", "安全培训师"],
  [
    "Sou bombeiro civil, técnico em segurança do trabalho e técnico em enfermagem. Ministro treinamentos de segurança, brigada de incêndio, primeiros socorros e resgate técnico para empresas.",
    "I am a civilian firefighter, occupational safety technician and nursing technician. I teach safety, fire brigade, first aid and technical rescue courses for companies.",
    "Soy bombero civil, técnico en seguridad laboral y técnico en enfermería. Imparto capacitaciones de seguridad, brigada de incendios, primeros auxilios y rescate técnico para empresas.",
    "我是专职消防员、职业安全技术员和护理技术员，为企业讲授安全、消防队伍、急救和技术救援课程。",
  ],
  [
    "Também presto consultoria técnica e acompanho brigadas. Os treinamentos seguem as normas regulamentadoras aplicáveis a cada atividade.",
    "I also provide technical consulting and support fire brigades. The courses follow the regulatory standards that apply to each activity.",
    "También presto consultoría técnica y acompaño brigadas. Las capacitaciones siguen las normas reglamentarias aplicables a cada actividad.",
    "我也提供技术咨询并指导消防队伍。培训遵循各项作业适用的法规标准。",
  ],
  ["Formação e qualificações", "Training and qualifications", "Formación y calificaciones", "资历与资质"],
  ["Projetos e", "Projects and", "Proyectos y", "项目与"],
  ["atuações", "fieldwork", "actuaciones", "现场实践"],
  [
    "Registros de treinamentos, simulações e demonstrações feitos em campo. Cada imagem traz a descrição do que foi fotografado.",
    "Photos of training, simulations and demonstrations carried out in the field. Each image comes with a description of what it shows.",
    "Registros de capacitaciones, simulacros y demostraciones realizados en campo. Cada imagen incluye la descripción de lo fotografiado.",
    "在现场进行的培训、模拟演练和演示的照片记录，每张图片都附有内容说明。",
  ],
  ["Empresas e parceiros", "Companies and partners", "Empresas y socios", "企业与合作伙伴"],
  ["para as quais já prestamos serviços", "we have already worked with", "para las que ya prestamos servicios", "我们已服务过的企业"],
  ["Solicite um treinamento", "Request a training", "Solicite una capacitación", "申请培训"],
  ["para a sua equipe", "for your team", "para su equipo", "为您的团队"],
  [
    "Informe o tipo de treinamento e o número de participantes. A resposta traz orientações sobre conteúdo, prazos e orçamento.",
    "Tell us the type of training and the number of participants. The reply covers content, timing and a quote.",
    "Indique el tipo de capacitación y el número de participantes. La respuesta incluye orientación sobre contenido, plazos y presupuesto.",
    "请告知培训类型和参加人数，回复将包含培训内容、时间安排和报价说明。",
  ],
  ["Segurança do trabalho, brigada e resgate.", "Occupational safety, fire brigade and rescue.", "Seguridad laboral, brigada y rescate.", "职业安全、消防队伍与救援。"],
  [
    "Treinamentos e consultoria em segurança do trabalho, com base em Recife, Pernambuco.",
    "Training and consulting in occupational safety, based in Recife, Pernambuco.",
    "Capacitaciones y consultoría en seguridad laboral, con sede en Recife, Pernambuco.",
    "职业安全培训与咨询，总部位于伯南布哥州累西腓。",
  ],
]

trainings.forEach((training, index) => {
  const source = [
    training.name,
    training.summary,
    training.objective,
    ...training.topics,
    training.context,
  ]
  source.forEach((text, field) => {
    const copy = trainingCopy[index]![field + 1]!
    rows.push([text, copy[0], copy[1], copy[2]])
  })
})

projects.forEach((project, index) => {
  const source = [
    project.title,
    project.category,
    project.eyebrow,
    project.summary,
    project.description,
    ...project.highlights,
  ]
  source.forEach((text, field) => {
    const copy = projectCopy[index]![field]!
    rows.push([text, copy[0], copy[1], copy[2]])
  })
})

for (const item of allMedia()) rows.push([item.alt.pt, item.alt.en, item.alt.es, item.alt.zh])

export const contentTranslations = rows
