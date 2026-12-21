# ABIS: быстрые сметы по дизайн‑проекту — рынок, технологии и рабочая архитектура продукта на 21 декабря 2026 года

## Что уже есть на рынке ремонта

Главный вывод из поиска: **рынок действительно научился обещать смету за часы или за один день, но в большинстве ремонтных компаний скорость пока достигается не «магической нейросетью», а хорошо организованным человеческим процессом**: стандартизированный прайс, инженер/сметчик, замер или готовый проект, шаблон сметы и ограниченный срок обработки. Публично подтверждённую автоматическую обработку самого дизайн‑проекта я нашёл лишь у небольшого числа российских компаний и специализированных программных продуктов.

То есть для ABIS важно разделить два рынка: «быстрая смета как сервис» и «автоматизированная смета как технология». Они пока пересекаются гораздо меньше, чем можно предположить по рекламе.

### Российские ремонтные компании с обещанием быстрой сметы

| Компания | Оффер и срок | Что дают на вход | Как, судя по источникам, считается | Насколько механизм подтверждён | Значение для ABIS |
|---|---|---|---|---|---|
| **LEBREN, СПб** | Детальная смета **за 1 день**; для дизайнеров отдельно предлагает бесплатно посчитать ремонт по проекту клиента. [1](https://lebrenspb.ru/partneram/?utm_source=chatgpt.com) [2](https://lebrenspb.ru/ceny/?utm_source=chatgpt.com) | Дизайн‑проект + замер инженера | Компания прямо пишет, что объёмы инженер считает «по собственной технологии расчёта»; каждая строка имеет объём и привязку к проекту. Но состав ПО или алгоритма не раскрыт. [2](https://lebrenspb.ru/ceny/?utm_source=chatgpt.com) | **Средняя**: собственная технология заявлена, ИИ не заявлен | Очень близкий конкурент по UX: дизайнер отдаёт проект → получает детальную построчную смету |
| **Remony** | На странице ремонта по готовому проекту одновременно заявлены «смета за 3 часа» и расчёт стоимости присланного дизайн‑проекта **за 24 часа**. [3](https://remony.ru/remont-po-gotovomu-proektu?utm_source=chatgpt.com) | Готовый дизайн‑проект | Публичного описания автоматизации нет | **Низкая** | Доказательство спроса именно на сценарий «пришли проект» |
| **ART‑A, СПб** | Предварительная смета по присланному плану примерно **за час**, подробная — за 2 часа. [4](https://art-a.ru/remont-kvartiryi-u-metro-devyatkino.html?utm_source=chatgpt.com) [5](https://art-a.ru/remont-kvartiryi-u-metro-ozerki.html?utm_source=chatgpt.com) | План квартиры по e‑mail | Механизм не раскрывается; вероятнее всего стандартизированный человеческий расчёт, но это уже **вывод**, а не заявленный факт | **Низкая** | Очень сильный маркетинговый benchmark скорости |
| **MetaVo, Краснодар** | Заявляет **смету за 2 часа**, включая ремонт новостроек и вторички. [6](https://metavo.ru/blog/sroki-remonta-kvartiry?utm_source=chatgpt.com) [7](https://www.metavo.ru/blog/remont-kvartiry-pod-klyuch-cena-za-m2?utm_source=chatgpt.com) [8](https://www.metavo.ru/blog/kak-otlichit-brigadu-ot-shabashnikov?utm_source=chatgpt.com) | Замер/описание объекта | На сайте публикуется детальный прайс отдельных работ, что позволяет быстро собирать смету из объёмов × ставок; автоматизация не раскрыта. [9](https://metavo.ru/blog/ceny-na-remont-2026-prays?utm_source=chatgpt.com) [8](https://www.metavo.ru/blog/kak-otlichit-brigadu-ot-shabashnikov?utm_source=chatgpt.com) | **Низкая–средняя** | Хороший пример rule-based модели поверх подробного каталога расценок |
| **AKSTRA, Москва** | Точная постатейная смета после замера **за 1 рабочий день**. [10](https://akstra.ru/?utm_source=chatgpt.com) | Замер, проект при наличии | Не раскрыто | **Низкая** | Benchmark SLA |
| **Строй Комплект Ремонт** | Бесплатный замер и смета **за 24 часа**; готовый дизайн‑проект принимают как исходные данные. [11](https://skremont.ru/ceny/?utm_source=chatgpt.com) [12](https://skremont.ru/?utm_source=chatgpt.com) | Замер + проект + бюджет | Пакетные цены + индивидуальный расчёт после замера, автоматизация не заявлена | **Средняя по процессу, низкая по технологии** | Хорошая двухступенчатая схема: грубый тариф → точный расчёт |
| **Столица Строй** | Смета **за один день**, считает работы и материалы по проекту. [13](https://stolstroy.ru/remont-kvartiry-po-dizayn-proektu/?utm_source=chatgpt.com) | Дизайн‑проект/замер | Механизм не раскрыт | **Низкая** | Прямой сценарий ABIS |
| **FormaPLUS** | «Точная смета на следующий день», ремонт по дизайн‑проекту. [14](https://formaplus-premium.ru/?utm_source=chatgpt.com) | Проект/заявка | Механизм не раскрыт | **Низкая** | Оффер, но технологического преимущества не обнаружено |
| **Точка Ремонта** | Предварительная смета **за 1 день**, затем финальная детальная смета по проекту. [15](https://point-remont.ru/kosmeticheskij-remont?utm_source=chatgpt.com) [16](https://point-remont.ru/prajs-list?utm_source=chatgpt.com) | Проект + бесплатный выезд | Двухэтапный расчёт; автоматизация публично не раскрыта | **Средняя по процессу** | Практически готовая модель «вилка → проверенная смета» |
| **Стройремонт.ру** | Точную смету после замера присылают **за 24 часа**, окончательную сумму затем фиксируют. [17](https://strojremont.ru/remont-pod-klyuch/?utm_source=chatgpt.com) | Замер; для дизайнерского ремонта используется дизайн‑проект | Механизм не раскрыт | **Низкая** | Benchmark для финального human-approved расчёта |
| **Проект Квартира** | «Точная смета за 24 часа», фиксируемая в договоре. [18](https://pkvartira.ru/services/smeta?utm_source=chatgpt.com) | Замер | Не раскрыто | **Низкая** | Показывает ценность фиксации цены после автоматического предварительного расчёта |
| **СК ДЕЛО** | «Смета за 1 день», включая пакеты с дизайн‑проектом. [19](https://skdelo77.ru/?utm_source=chatgpt.com) | Заявка/проект | Не раскрыто | **Низкая** | Маркетинговый benchmark |
| **MosStroiDom** | Замер → смета **за 24 часа** → договор. [20](https://mosstroidom.ru/?utm_source=chatgpt.com) | Замер/проект | Не раскрыто | **Низкая** | Обычная ручная модель с коротким SLA |
| **РемСтройКубань** | «Смета за 24 часа», в том числе при заказе дизайн‑проекта. [21](https://rsk23.ru/tseny/stoimost-dizajn-proekta/?utm_source=chatgpt.com) | Проект/замер | Не раскрыто | **Низкая** | Benchmark |
| **Ремонт Офф** | Онлайн‑калькулятор стоимости «за 2 минуты», затем замерщик и смета **за 2 часа**. [22](https://remotoff.ru/?utm_source=chatgpt.com) | Шесть ответов в квизе → замер | Квиз даёт параметрический предварительный расчёт; технология финальной сметы не раскрыта | **Средняя** | Особенно интересен для быстрого ABIS‑Lite без разбора PDF |

Из найденного списка именно **LEBREN** публично говорит о собственной технологии расчёта объёмов, а большинство остальных компаний обещают скорость, но **не публикуют доказательств, что сам дизайн‑проект автоматически распознаётся программой**. Поэтому их нельзя считать подтверждёнными примерами AI‑estimating.

Есть и более сильный российский пример именно внутри строительной компании: **АВ ГРУПП** публично показывает три ИИ‑инструмента — расчёт сметы из Excel с объёмами, создание сметы из загруженных чертежей и смету из текстового/голосового описания. Результат выгружается в Excel или PDF. Это уже не просто рекламный SLA, а заявленная программная автоматизация. [23](https://www.avnsk.ru/ai-raschet-smet/?utm_source=chatgpt.com) [24](https://www.avnsk.ru/ai-raschet-smet?utm_source=chatgpt.com)

За рубежом аналогичный сервис чаще продаётся не как часть ремонтной компании, а как **estimating service**. Ashton Paul в Великобритании принимает PDF/JPG/PNG с планами, фасадами, разрезами и спецификациями и возвращает itemised preliminary estimate в течение 24 часов; компания прямо предупреждает, что это не фиксированная строительная котировка. [25](https://www.ashton-paul.co.uk/quick-estimate?utm_source=chatgpt.com) Edge Estimates принимает PDF/DWG/DXF/RVT, спецификации и фотографии существующего объекта и выдаёт постатейную смету за 24–72 часа; для реконструкций указывает 24–48 часов и использует локализованные RSMeans‑данные. [26](https://edgeestimates.com/residential-service/?utm_source=chatgpt.com) Plane Estimates принимает те же форматы и предлагает rush‑расчёт в тот же день. [27](https://planestimates.com/get-quote?utm_source=chatgpt.com) Parrot Ones строит предварительную реконструкционную смету даже по фотографиям и видео и обещает ответ в течение 24 часов, но расчёт проверяют специалисты. [28](https://parrotones.com/virtual-estimate/?utm_source=chatgpt.com)

Это важный паттерн: **сильные игроки не пытаются заставить одну модель сразу выдать договорную цену. Они разделяют automatic/rapid takeoff, pricing и человеческое подтверждение.**

## Продукты, которые уже автоматизируют смету

В этой части рынок в 2026 году существенно интереснее. Я нашёл четыре уже сформировавшихся технологических подхода.

### Распознавание чертежа и автоматический quantity takeoff

**Kreo** — один из наиболее близких технологических ориентиров для ABIS. Система принимает PDF, CAD и изображения, а Auto Measure автоматически распознаёт и измеряет помещения, стены, двери, окна, покрытия и пользовательские объекты. Результат затем используется для BoQ, cost plan и estimate. В декабре 2026 Kreo также публикует API, возвращающий координаты, длины, толщины, площади и периметры — то есть сам слой CV/QTO уже становится доступным как инфраструктура для чужого продукта. [29](https://help-takeoff.kreo.net/en/articles/5723499-what-is-kreo-software?utm_source=chatgpt.com) [30](https://help-takeoff.kreo.net/en/articles/11688721-auto-measure-30?utm_source=chatgpt.com) [31](https://help-takeoff.kreo.net/en/articles/11688710-getting-started-with-the-kreo-api?utm_source=chatgpt.com)

**Togal.AI** автоматизирует распознавание площадей, линейных размеров и объектов непосредственно из строительных планов; количественные данные экспортируются в Excel или передаются в estimating‑системы. Компания заявляет автоматическое измерение в течение минут и до 98% accuracy, но это именно собственное маркетинговое заявление. [32](https://www.togal.ai/trades/gc?utm_source=chatgpt.com) [33](https://www.togal.ai/?trk=test&utm_source=chatgpt.com) [34](https://www.togal.ai/blog/quantity-takeoff-methods-in-construction?utm_source=chatgpt.com)

**Autodesk Forma Takeoff** сочетает 2D‑takeoff с автоматическими количествами из 3D BIM; Autodesk AI умеет по одному отмеченному символу автоматически найти и посчитать аналогичные символы на листе. Forma Estimate затем связывает quantities с cost estimate. [35](https://www.autodesk.com/products/forma-takeoff/overview?linkId=72468146&mktvar002=1065768&utm_source=chatgpt.com) [36](https://www.autodesk.com/products/forma-estimate/overview?utm_source=chatgpt.com)

**Procore Takeoff** также заявляет AI‑driven extraction quantities из 2D‑планов и BIM с переводом quantities в estimate. [37](https://www.procore.com/fc/takeoff?utm_source=chatgpt.com)

**DOST Analysis** интересен архитектурой контроля: ИИ сам готовит первый takeoff из PDF, но каждое измерение визуально привязано к исходному чертежу; сметчик проверяет и исправляет quantities перед pricing. [38](https://www.dost.pro/en/ai_page?utm_source=chatgpt.com)

**Metr AI** особенно близок интерьерной задаче: пользователь загружает PDF, DWG, изображения, IFC, спецификации и BoQ и обычным языком просит, например, посчитать стены, полы, плитку, потолки или плинтус по комнатам. Каждая quantity сохраняет графическую трассировку на плане, формулы включаются в Excel. [39](https://www.metr-plan.com/en?utm_source=chatgpt.com)

Это для ABIS, возможно, более полезный ориентир, чем универсальные системы для генподрядчиков: **request → помещение → поверхность → quantity → доказательство на листе**.

### Полная цепочка «чертёж → количества → цена»

Здесь технологическая граница сильно продвинулась именно в 2026 году.

**Handoff H1** в июле 2026 года выпустил специализированную систему для residential blueprints. H1 читает весь комплект чертежей, cross‑references разные листы и запускает специализированных агентов по отдельным trades; результат — полный material takeoff, который сразу переходит в estimate/proposal. Компания сообщает результат 81,6% на собственном открытом benchmark по жилым проектам и предоставляет H1 через API. Это один из самых прямых технологических аналогов того, что может стать ABIS. [40](https://www.handoff.ai/blog/handoff-h1-ai-takeoffs?trk=article-ssr-frontend-pulse_little-text-block&utm_source=chatgpt.com) [41](https://finance.yahoo.com/technology/ai/articles/handoff-launches-h1-first-ai-123000279.html?utm_source=chatgpt.com)

При этом прежняя часть Handoff уже умела делать моментальные estimates из текстового scope, голосовой заметки, фотографии или floor plan и использовать актуальные supplier pricing. [42](https://www.handoff.ai/instant-ai-estimates?utm_source=chatgpt.com) [43](https://www.nemetschekgroup.com/en/news-media/ngroup-strategic-investment-handoff?utm_source=chatgpt.com)

**Eano Pro** принимает архитектурный PDF, просит указать требуемый scope и формирует itemized estimate с работой и материалами; большинство заявленных результатов готовы примерно за 15 минут. [44](https://www.eano.com/products/ai-takeoff-software?utm_source=chatgpt.com)

**Takeoff Daddy** автоматизирует detection walls/windows/doors/fixtures, после чего пользователь проверяет quantities, а система применяет material/labor pricing, overhead, profit, tax, waste factors и productivity rates. Это практически textbook‑архитектура ABIS: **AI quantity engine + deterministic estimating engine**. [45](https://www.takeoffdaddy.com/use-cases/automated-takeoffs?utm_source=chatgpt.com) [46](https://www.takeoffdaddy.com/construction-estimating?utm_source=chatgpt.com)

**Ruh AI** заявляет takeoff по 37 строительным направлениям, привязку к собственному price book компании и 425 редактируемых starting recipes; каждый output предполагает human approval. [47](https://www.ruh.ai/industrial/construction/takeoff-estimator?utm_source=chatgpt.com) [48](https://www.ruh.ai/?utm_source=chatgpt.com)

**Buildlr** сфокусирован именно на interior renovation: bathroom, kitchen, tiling, painting, drywall, plumbing и electrical. Платформа подчёркивает, что использует формулы, связанные с размерами комнаты — площадью стен, пола, периметром, task‑параметрами и количеством материалов. [49](https://buildlr.com/en/estimation-intelligence/?utm_source=chatgpt.com)

**Ploro AI** уже делает узкую квартирную вертикаль: загружается floor plan, система распознаёт помещения, предлагает набор электротехнических материалов и формирует клиентскую котировку. [50](https://www.ploroai.io/en?utm_source=chatgpt.com)

### Российские продукты — здесь произошло самое интересное

К концу 2026 года российский сегмент уже гораздо ближе к идее ABIS, чем несколько лет назад.

| Продукт | Что умеет | Вход → выход | Что подтверждено |
|---|---|---|---|
| **Constract.io** | AI‑смета ремонта **за 2 минуты** | PDF/JPG дизайн‑проекта, план, фото → работы и материалы по помещениям | Прямо ориентирован на ремонтные компании, бригады и дизайнеров. [51](https://constract.io/?utm_source=chatgpt.com) |
| **Смета AI** | Находит комнаты, отделку и объёмы, показывает источник каждой цифры | PDF дизайн‑проекта + размеры/фото → Excel по комнатам и листам | Очень близко к целевой модели ABIS. [52](https://www.smeta-ai.pro/?utm_source=chatgpt.com) |
| **СметаПро** | ИИ разбирает PDF дизайн‑проекта, определяет объёмы и применяет прайс компании | PDF → editable estimate | Подтверждена работа с пользовательским прайс‑листом. [53](https://www.ai-smeta-pro.ru/?utm_source=chatgpt.com) |
| **ПРОСТОСМЕТА** | Создаёт черновик сметы из проектной документации | PDF → распознанные спецификации, таблицы, чертежи → выбранные расценки | В версии 2.3 июня 2026 заявлены улучшенный анализ чертежей и выявление скрытых работ; заявленный срок 5–20 минут. [54](https://www.simplysmeta.ru/help/createfrompd?utm_source=chatgpt.com) [55](https://simplysmeta.ru/blog/?id=23&utm_source=chatgpt.com) |
| **Freesmetaonline / Смета по проекту** | Автоматически создаёт смету из чертежа, ТЗ, спецификации или ВОР | Проект → Excel / ГРАНД‑Смета / собственный формат | Заявлен расчёт «по проекту за час». [56](https://freesmetaonline.ru/beforeNewSmetaPlan?utm_source=chatgpt.com) |
| **Smetarubot** | Извлекает наименования, размеры и количества из чертежей и таблиц | Чертёж → проверяемая Excel‑смета | ИИ‑распознавание заявлено; независимый benchmark не обнаружен. [57](https://smeta-po-chertezham.ru/?utm_source=chatgpt.com) |
| **Smetroom** | AI‑распознаёт планировку квартиры и связывает помещения, работы, материалы и дизайн | Планировка → структура ремонта и смета | Очень релевантная B2C/B2B UX‑модель. [58](https://smetroom.ru/?utm_source=chatgpt.com) |
| **Resmeta** | AI‑сметчик по описанию, фото или дизайн‑проекту | Голос/фото/project → работы, материалы и объёмы | Заявляет результат AI‑сметы за 30 секунд. [59](https://www.resmeta.ru/?utm_source=chatgpt.com) [60](https://resmeta.ru/?utm_source=chatgpt.com) |
| **Smeta Studio** | «ИИ‑сметчик» собирает смету из проекта и замеров | PDF/замеры → позиции сметы | Публично демонстрируется запрос вроде «посчитай стены и полы под ключ». [61](https://smetastudio.ru/?utm_source=chatgpt.com) |
| **BauAI** | Читает ТЗ, считает ВОР и сметы по чертежам | ПД → quantities, estimate, commercial proposal | Производитель заявляет обучение на строительных нормативах, тендерах и рыночных данных. [62](https://www.bau4you.co/bauai?utm_source=chatgpt.com) [63](https://bau4you.co/features/ai?utm_source=chatgpt.com) |
| **+Альянс Объёмы** | Автоматически считает quantities из DWG | DWG → Excel ВОР | Особенно важная идея: «считает сервер, ИИ только объясняет», т.е. геометрия отделена от LLM. [64](https://plus-aliance.ru/solutions/automation/obemy/?utm_source=chatgpt.com) |
| **Сметрикс** | ИИ подбирает нормативную расценку к строке ВОР | ВОР → выбранные нормы | **Не читает чертежи и не считает quantities** — хороший пример специализированного второго слоя. [65](https://smetrix.ru/smeta-neiroset/?utm_source=chatgpt.com) [66](https://smetrix.ru/guides/ii-dlya-smetchika/?utm_source=chatgpt.com) |
| **Hands / «Стилист»** | Генерирует дизайн и предварительную смету | План или фото + пожелания + бюджет → дизайн/смета, затем менеджер дорабатывает | Реальная связка AI front end + человек перед ремонтом. [67](https://prm.hands.ru/stylist/?utm_source=chatgpt.com) |

Для ABIS здесь есть довольно важная возможность позиционирования. Российские продукты уже начинают распознавать PDF, но публично мало кто показывает **одновременно**: визуальную доказуемость каждой quantity, собственный прайс подрядчика, уверенность модели, историю изменений проекта и две версии результата — «мгновенная предварительная» и «проверенная договорная».

## Как на самом деле устроена быстрая смета

По найденным продуктам рынок фактически раскладывает задачу на семь разных вычислительных задач. Это полезнее, чем искать одну «идеальную нейросеть».

**Первая — document understanding.** Система должна определить листы, планы, экспликации, спецификации, разрезы, ведомости отделки, маркировки помещений и масштаб. Эту часть всё чаще делают multimodal AI и OCR/document models; Kreo, Handoff, Metr, DOST и российская ПРОСТОСМЕТА используют такой подход. [29](https://help-takeoff.kreo.net/en/articles/5723499-what-is-kreo-software?utm_source=chatgpt.com) [40](https://www.handoff.ai/blog/handoff-h1-ai-takeoffs?trk=article-ssr-frontend-pulse_little-text-block&utm_source=chatgpt.com) [39](https://www.metr-plan.com/en?utm_source=chatgpt.com) [38](https://www.dost.pro/en/ai_page?utm_source=chatgpt.com) [55](https://simplysmeta.ru/blog/?id=23&utm_source=chatgpt.com)

**Вторая — геометрия.** Это уже не задача LLM. Нужно получить полигоны комнат, длины стен, высоты, дверные и оконные проёмы, counts объектов. Продукты вроде Kreo возвращают координаты, длины, площади и периметры как структурированные данные через API; +Альянс сознательно отделяет детерминированный вычислитель геометрии от ИИ. [31](https://help-takeoff.kreo.net/en/articles/11688710-getting-started-with-the-kreo-api?utm_source=chatgpt.com) [64](https://plus-aliance.ru/solutions/automation/obemy/?utm_source=chatgpt.com)

**Третья — превращение geometry в scope of work.** Например, наличие стены ещё не означает автоматически «демонтаж + грунтовка + штукатурка + два слоя шпаклёвки + покраска». Здесь нужен rule engine: тип существующего состояния + тип новой отделки + технологическая карта → набор операций.

**Четвёртая — нормы ресурсов.** Для каждой операции нужны расход материала и трудоёмкость: сколько смеси, краски, профиля, кабеля или человеко‑часов приходится на единицу quantity. Российская нормативная система и коммерческие прайсы используют именно такой ресурсный принцип; федеральные сметные цены также строятся вокруг материалов, изделий, конструкций и ресурсов. [68](https://minstroyrf.gov.ru/trades/dwd-state-fer.php?ID=113&utm_source=chatgpt.com#page=1) [69](https://rosstat.gov.ru/free_doc/new_site/prices/stroit/meta.htm?utm_source=chatgpt.com)

**Пятая — pricing.** Здесь AI почти не нужен: quantity × rate. Цены должны поступать либо из прайса ремонтной компании, либо из supplier catalog/API, либо из региональной базы. Handoff, например, подчёркивает интеграцию с актуальными supplier prices, а XBuild в roofing подключает цены поставщиков напрямую. [43](https://www.nemetschekgroup.com/en/news-media/ngroup-strategic-investment-handoff?utm_source=chatgpt.com) [70](https://www.prnewswire.com/news-releases/xbuild-raises-19m-series-a-launches-ai-powered-residential-roofing-estimate-product-302664721.html?utm_source=chatgpt.com)

**Шестая — коммерческие надбавки.** Накладные, прибыль, логистика, временные работы, управление объектом и contingency должны считаться отдельными правилами, а не придумыватьcя LLM. RICS NRM прямо отделяет стоимость building works от main contractor preliminaries, overheads/profit, risk allowances и inflation. [71](https://www.rics.org/content/dam/ricsglobal/documents/standards/NRM1_Oct2022.pdf?utm_source=chatgpt.com#page=45)

**Седьмая — проверка человеком.** Это пока не временный костыль, а часть зрелой архитектуры. Beam выдаёт AI‑takeoffs с human QA, DOST заставляет проверять измерения на самом плане, Takeoff Daddy требует review/edit перед использованием quantities, Ruh предполагает human approval. [72](https://www.ibeam.ai/general-contractor-software?utm_source=chatgpt.com) [38](https://www.dost.pro/en/ai_page?utm_source=chatgpt.com) [45](https://www.takeoffdaddy.com/use-cases/automated-takeoffs?utm_source=chatgpt.com) [48](https://www.ruh.ai/?utm_source=chatgpt.com)

Практический опыт estimators хорошо объясняет зачем. На Reddit пользователи Togal регулярно отмечают, что AI хорошо ускоряет площади, counts и часть простых takeoffs, но результат всё равно проверяют, а вертикальные поверхности, плохие drawings и сложные trade‑условия требуют ручной корректировки. Это не статистически репрезентативное исследование, но полезный независимый сигнал в противовес vendor marketing. [73](https://www.reddit.com/r/quantitysurveying/comments/1jnym6e/tech_heads_talk_to_me_about_take_off_estimating/?utm_source=chatgpt.com) [74](https://www.reddit.com/r/estimators/comments/1ajicqk/experience_with_togalai_estimating_with_ai/?utm_source=chatgpt.com) [75](https://www.reddit.com/r/estimators/comments/1ljkj48/using_togalai_for_estimating/?utm_source=chatgpt.com)

## Формулы и модели, которые можно положить в ABIS

Здесь стоит избегать идеи «найти секретный коэффициент ремонта». Его нет. Рабочие системы строятся из прозрачных формул, а коэффициенты либо приходят из технологии работ и прайса компании, либо обучаются на её исторических объектах.

Для каждого помещения сначала рассчитывается **геометрический takeoff**:

\[
A_{floor}=Area(\text{polygon комнаты})
\]

\[
A_{ceiling}\approx A_{floor}
\]

для обычной горизонтальной геометрии, а площадь отделки стен:

\[
A_{walls}=\sum (L_i\times H_i)-A_{doors}-A_{windows}
\]

Плинтус:

\[
L_{skirting}=Perimeter-\sum Width_{door}
\]

Эти формулы — обычная геометрия, а не специальные отраслевые коэффициенты. Именно площади, линейные размеры, объёмы и counts являются базовыми quantities в современных takeoff‑системах; RICS NRM стандартизует подробное измерение building works, а Kreo возвращает эти величины непосредственно из чертежей. [76](https://www.rics.org/profession-standards/rics-standards-and-guidance/sector-standards/construction-standards/nrm?utm_source=chatgpt.com) [31](https://help-takeoff.kreo.net/en/articles/11688710-getting-started-with-the-kreo-api?utm_source=chatgpt.com)

Дальше каждая quantity превращается в ресурсы:

\[
Material_j=Q_i\times Consumption_{ij}\times(1+Waste_{ij})
\]

\[
Labor_i=Q_i\times ProductivityRate_i
\]

\[
Cost_{labor,i}=Labor_i\times HourlyRate
\]

\[
Cost_{material,j}=Material_j\times UnitPrice_j
\]

Публичные продукты подтверждают саму структуру: Takeoff Daddy отдельно поддерживает waste factors и productivity rates, а Buildlr связывает формулы с геометрией помещения и quantities материалов. Универсального «отходы = 10%» или иного единого коэффициента рынок не устанавливает — он зависит от материала, формата, раскладки и технологии, поэтому ABIS не следует зашивать произвольную константу. [46](https://www.takeoffdaddy.com/construction-estimating?utm_source=chatgpt.com) [49](https://buildlr.com/en/estimation-intelligence/?utm_source=chatgpt.com)

Базовая стоимость работы может считаться:

\[
DirectCost=\sum Cost_{labor}+\sum Cost_{material}+\sum Cost_{equipment}
\]

а коммерческая цена:

\[
Price=DirectCost+Preliminaries+Overhead+Profit+Risk+Tax
\]

RICS NRM именно так концептуально разделяет прямую стоимость building works, preliminaries, contractor overhead/profit, risk и инфляционные allowances. [71](https://www.rics.org/content/dam/ricsglobal/documents/standards/NRM1_Oct2022.pdf?utm_source=chatgpt.com#page=45)

Для первого мгновенного результата по неполному проекту полезнее **параметрическая модель**. AACE определяет parametric estimate как алгоритм или cost estimating relationship, где стоимость выводится из абстрактных параметров scope; типичными методами являются gross unit costs, factoring и регрессионные cost models. Для построения такой модели AACE рекомендует собрать исторические проекты, нормализовать данные, определить cost drivers, обучить relationship, протестировать и документировать его. [77](https://library.aacei.org/terminology/welcome.shtml?code_entry=MANAGEMENT_RESERVE&sub=Get+Definition&utm_source=chatgpt.com) [78](https://web.aacei.org/docs/default-source/toc/toc_sk6.pdf?utm_source=chatgpt.com#page=21)

Для ABIS это может быть модель вида:

\[
C=f(S,\ N_{rooms},\ N_{wet},\ L_{walls},\ finish\_level,\ demolition,\ engineering,\ city,\ ceiling\_height,\ project\_complexity)
\]

Это **моя предлагаемая архитектура для ABIS, а не опубликованная рыночная формула**. Коэффициенты следует обучать на фактических сметах и финальных расходах конкретных ремонтных компаний.

Для вилки вместо ложной точности я бы выдавал:

\[
Estimate=[P_{low},P_{base},P_{high}]
\]

где диапазон строится либо из residual distribution модели на прошлых объектах, либо Monte‑Carlo по неопределённым quantities и rates. AACE прямо рассматривает параметрическое моделирование риска и contingency в зависимости от уровня определённости scope и сложности проекта. [79](https://web.aacei.org/docs/default-source/toc/toc_42r-08.pdf?utm_source=chatgpt.com#page=4)

То есть **не надо придумывать +15% «на всякий случай»**. ABIS сможет со временем сказать: «при таком наборе входных данных аналогичные проекты нашей компании попадали в ±8% в 80% случаев». Это намного сильнее и коммерчески, и математически.

## Как я бы собрал MVP ABIS

Самый реалистичный первый продукт — **не пытаться сразу заменить сметчика**.

Я бы сделал две кнопки.

**«Предварительная смета за 2–5 минут».** Пользователь загружает дизайн‑проект PDF. ABIS находит листы с планировкой, экспликацию и планы отделки, распознаёт помещения и ключевую геометрию, а затем через rules + прайс компании формирует 20–50 укрупнённых разделов: демонтаж, стены, потолок, пол, плитка, сантехника, электрика, двери и т.д. Выход: диапазон цены, список предположений и confidence. Это продукт, который может работать даже при 80–90% полноте extraction.

**«Проверенная смета».** Все строки, где confidence ниже порога, идут сметчику. Он кликает на строку и сразу видит фрагмент листа, из которого взята quantity. После corrections система пересчитывает всё и выпускает детальную смету. Эта архитектура уже подтверждается подходами DOST, Metr, Beam и Handoff: автоматическое извлечение + traceability + review, а не автономная «чёрная коробка». [38](https://www.dost.pro/en/ai_page?utm_source=chatgpt.com) [39](https://www.metr-plan.com/en?utm_source=chatgpt.com) [72](https://www.ibeam.ai/general-contractor-software?utm_source=chatgpt.com) [40](https://www.handoff.ai/blog/handoff-h1-ai-takeoffs?trk=article-ssr-frontend-pulse_little-text-block&utm_source=chatgpt.com)

Технологически ABIS стоит строить не как один giant prompt, а как pipeline:

**PDF → классификация листов → OCR/vision → геометрическая модель помещения → quantity graph → технологические rules → price book → estimate → confidence → human review.**

Ключевой внутренний объект я бы сделал не «строкой сметы», а **графом доказательств**:

`помещение → поверхность/объект → лист → геометрия → quantity → операция → ресурс → ставка → цена`.

Это позволит отвечать на главный вопрос сметчика: **«Откуда взялась эта цифра?»** Именно traceability уже становится заметным конкурентным преимуществом у Metr, DOST и российских Смета AI/+Альянс. [39](https://www.metr-plan.com/en?utm_source=chatgpt.com) [38](https://www.dost.pro/en/ai_page?utm_source=chatgpt.com) [52](https://www.smeta-ai.pro/?utm_source=chatgpt.com) [64](https://plus-aliance.ru/solutions/automation/obemy/?utm_source=chatgpt.com)

Для первого пилота достаточно взять **100–300 завершённых квартир одной ремонтной компании**. Сохранить дизайн‑проекты, исходные сметы, исправленные quantities, договорные цены и фактические допработы. Затем отдельно измерять четыре ошибки: accuracy распознавания помещений, ошибка quantities, точность определения scope и итоговую ошибку цены. Если проверять только «итоговая сумма совпала», можно получить правильный total из неправильных составляющих.

Лучший продуктовый metric я бы сформулировал так: **процент строк и рублей сметы, принятых сметчиком без изменения**, плюс minutes of estimator time per project. Это лучше красивого vendor‑показателя «AI accuracy 98%», потому что напрямую отражает экономию компании.

## Что меняется к 2027 году

Дальше — **прогноз, а не факты**.

К концу 2026 рынок явно движется от отдельных функций «найди комнаты» и «посчитай площади» к **agentic estimating**. Kreo уже продвигает агентный workflow и API; Beam в декабре 2026 представил AI Agent, который работает с quantities и supplier quotations; Handoff H1 запускает специализированных trade‑agents по всему комплекту residential drawings. [80](https://www.kreo.net/solutions/ai-agentic-workflow-for-takeoff-and-estimating?utm_source=chatgpt.com) [81](https://www.ibeam.ai/blog/introducing-beam-ai-agent-our-next-generation-of-construction-ai?utm_source=chatgpt.com) [40](https://www.handoff.ai/blog/handoff-h1-ai-takeoffs?trk=article-ssr-frontend-pulse_little-text-block&utm_source=chatgpt.com)

Поэтому в 2027 году наиболее вероятным становится pipeline, где система самостоятельно:

загружает проект → понимает его состав → извлекает quantities → задаёт вопросы о недостающих данных → применяет прайс подрядчика → проверяет противоречия → формирует estimate → отдаёт сметчику только исключения.

Это прогноз, но направление подтверждают сразу несколько независимых разработок конца 2026 года. Handoff выпустил API для полного blueprint takeoff, Kreo — API структурированных измерений, Beam — conversational agent, а XBuild получил $19 млн на развитие agentic estimating, первоначально начав с roofing и планируя расширение на painting, HVAC, plumbing и другие trades. [41](https://finance.yahoo.com/technology/ai/articles/handoff-launches-h1-first-ai-123000279.html?utm_source=chatgpt.com) [31](https://help-takeoff.kreo.net/en/articles/11688710-getting-started-with-the-kreo-api?utm_source=chatgpt.com) [81](https://www.ibeam.ai/blog/introducing-beam-ai-agent-our-next-generation-of-construction-ai?utm_source=chatgpt.com) [70](https://www.prnewswire.com/news-releases/xbuild-raises-19m-series-a-launches-ai-powered-residential-roofing-estimate-product-302664721.html?utm_source=chatgpt.com)

Ещё один важный сигнал — вертикализация. YC‑стартап **Rudus** в 2026 году строит AI исключительно для concrete takeoff; XBuild сначала решил roofing; Ploro — electrical; Buildlr — renovation. [82](https://www.ycombinator.com/companies/rudus?utm_source=chatgpt.com) [70](https://www.prnewswire.com/news-releases/xbuild-raises-19m-series-a-launches-ai-powered-residential-roofing-estimate-product-302664721.html?utm_source=chatgpt.com) [50](https://www.ploroai.io/en?utm_source=chatgpt.com) [49](https://buildlr.com/en/estimation-intelligence/?utm_source=chatgpt.com) Поэтому у ABIS есть шанс выиграть не попыткой стать «ИИ для всей стройки», а очень глубокой специализацией на **дизайн‑проектах квартир и частных домов российского формата**.

И здесь есть неочевидное преимущество. Дизайн‑проекты жилого интерьера значительно более стандартизированы по смыслу, чем произвольные строительные комплекты: планировка, демонтаж/монтаж, потолки, полы, электрика, сантехника, развёртки, ведомости отделки. Поэтому задача ABIS потенциально **проще**, чем универсальный construction takeoff, а коммерческая ценность для дизайнера появляется уже до достижения абсолютной точности.

Наиболее сильный оффер продукта я поэтому вижу не как «ИИ заменит сметчика», а примерно так:

**«Загрузите дизайн‑проект. Через несколько минут получите предварительную смету с вилкой бюджета, а сметчик увидит только строки, которые требуют проверки. Каждая цифра привязана к листу проекта».**

Это одновременно решает три реальных проблемы, которые видны по рынку: заказчик хочет цену сразу, дизайнер хочет понять реализуемость проекта до отправки подрядчику, а подрядчик не хочет тратить несколько часов квалифицированного сметчика на каждую заявку.

По состоянию на 21 декабря 2026 года я не нашёл убедительного подтверждения существования системы, которая **без человеческого контроля** стабильно превращает произвольный российский интерьерный дизайн‑проект в полностью договорную, постатейную и гарантированно точную смету. Даже наиболее развитые международные продукты либо ограничивают область задачи, либо сохраняют review/QA. Это, скорее, хорошая новость для ABIS: достаточно решить не «100% автономную смету», а **80–95% рутинной работы плюс удобнейшую проверку оставшихся процентов**. [38](https://www.dost.pro/en/ai_page?utm_source=chatgpt.com) [72](https://www.ibeam.ai/general-contractor-software?utm_source=chatgpt.com) [45](https://www.takeoffdaddy.com/use-cases/automated-takeoffs?utm_source=chatgpt.com) [75](https://www.reddit.com/r/estimators/comments/1ljkj48/using_togalai_for_estimating/?utm_source=chatgpt.com)

Поиск охватывал официальные сайты и документацию, новости, продуктовые релизы, YouTube и Reddit. YouTube дал полезные свежие демонстрации Beam 2026 года, где показана автоматическая обработка plans с последующим QC. [83](https://www.youtube.com/watch?v=Lep2dK7l-TE&utm_source=chatgpt.com) [84](https://www.youtube.com/watch?v=e6HQdqL1Nyc&utm_source=chatgpt.com) Instagram, Threads и X существенно хуже индексируются открытым поиском и часто требуют авторизации/динамической загрузки, поэтому систематически подтвердить через них дополнительные механики компаний не удалось; их отсутствие в отчёте не означает отсутствие соответствующих публикаций. Абсолютную полноту всего мирового рынка по открытым источникам гарантировать нельзя, но найденного массива уже достаточно, чтобы не начинать архитектуру ABIS с нуля: наиболее жизнеспособная схема к концу 2026 года — **computer vision + deterministic geometry + rules/recipes + собственный price book + confidence/traceability + human-in-the-loop**.

## Источники

1. [Партнёрство для дизайнеров интерьера в СПб | LEBREN](https://lebrenspb.ru/partneram/?utm_source=chatgpt.com)
2. [Сколько стоит ремонт квартиры в СПб: цена за м² в 2026 году | LEBREN](https://lebrenspb.ru/ceny/?utm_source=chatgpt.com)
3. [Ремонт квартиры по готовому дизайн-проекту - воплотим вашу идею](https://remony.ru/remont-po-gotovomu-proektu?utm_source=chatgpt.com)
4. [Ремонт и отделка квартир метро Девяткино в СПб](https://art-a.ru/remont-kvartiryi-u-metro-devyatkino.html?utm_source=chatgpt.com)
5. [Ремонт и отделка квартир метро Озерки в СПб](https://art-a.ru/remont-kvartiryi-u-metro-ozerki.html?utm_source=chatgpt.com)
6. [Сроки ремонта квартиры: сколько длится и от чего зависит в 2026 | MetaVo](https://metavo.ru/blog/sroki-remonta-kvartiry?utm_source=chatgpt.com)
7. [Ремонт квартиры под ключ в Краснодаре в 2026: цена за м2 и что входит | MetaVo](https://www.metavo.ru/blog/remont-kvartiry-pod-klyuch-cena-za-m2?utm_source=chatgpt.com)
8. [Как отличить нормальную бригаду от шабашников за 10 минут разговора | MetaVo](https://www.metavo.ru/blog/kak-otlichit-brigadu-ot-shabashnikov?utm_source=chatgpt.com)
9. [Сколько стоит ремонт в 2026 году: полный прайс на все виды работ в Краснодаре | MetaVo](https://metavo.ru/blog/ceny-na-remont-2026-prays?utm_source=chatgpt.com)
10. [Ремонт квартир и коммерческих помещений в Москве — AKSTRA | От дизайн-проекта до сдачи под ключ](https://akstra.ru/?utm_source=chatgpt.com)
11. [Цены на ремонт квартир и домов в Москве и МО](https://skremont.ru/ceny/?utm_source=chatgpt.com)
12. [Ремонт квартир и домов в Москве и МО — Строй Комплект Ремонт](https://skremont.ru/?utm_source=chatgpt.com)
13. [Ремонт квартиры по дизайн-проекту в Москве — от 20 000 ₽/м² | Столица Строй](https://stolstroy.ru/remont-kvartiry-po-dizayn-proektu/?utm_source=chatgpt.com)
14. [FormaPLUS](https://formaplus-premium.ru/?utm_source=chatgpt.com)
15. [Косметический ремонт квартир в Москве — быстро, аккуратно, под ключ](https://point-remont.ru/kosmeticheskij-remont?utm_source=chatgpt.com)
16. [Прайс лист на отделочные работы 2026 | Стоимость ремонта квартир под ключ в Москве | Ремонт квартир цена за 1м2](https://point-remont.ru/prajs-list?utm_source=chatgpt.com)
17. [Ремонт под ключ в Москве и МО — от 20 000 ₽/м² | Стройремонт.ру](https://strojremont.ru/remont-pod-klyuch/?utm_source=chatgpt.com)
18. [Смета на ремонт квартиры — онлайн-расчёт | Проект Квартира](https://pkvartira.ru/services/smeta?utm_source=chatgpt.com)
19. [СК ДЕЛО - строительство, дизайн, отделка](https://skdelo77.ru/?utm_source=chatgpt.com)
20. [Ремонт квартир под ключ в Москве: дизайн, строительство, проектирование](https://mosstroidom.ru/?utm_source=chatgpt.com)
21. [Стоимость дизайн проекта - РемСтройКубань](https://rsk23.ru/tseny/stoimost-dizajn-proekta/?utm_source=chatgpt.com)
22. [Ремонт Офф](https://remotoff.ru/?utm_source=chatgpt.com)
23. [ИИ-ассистент для расчета смет | АВ ГРУПП - строительная компания](https://www.avnsk.ru/ai-raschet-smet/?utm_source=chatgpt.com)
24. [ИИ-ассистент для расчета смет | АВ ГРУПП - строительная компания](https://www.avnsk.ru/ai-raschet-smet?utm_source=chatgpt.com)
25. [Free Builder's Estimate | Ashton Paul](https://www.ashton-paul.co.uk/quick-estimate?utm_source=chatgpt.com)
26. [Residential Construction Takeoff and Estimating Services](https://edgeestimates.com/residential-service/?utm_source=chatgpt.com)
27. [Get a Quote | Plane Estimates — Construction Cost Estimating](https://planestimates.com/get-quote?utm_source=chatgpt.com)
28. [Virtual Remodeling Estimate From Photos- Parrotones](https://parrotones.com/virtual-estimate/?utm_source=chatgpt.com)
29. [What is Kreo Software? | Kreo Software](https://help-takeoff.kreo.net/en/articles/5723499-what-is-kreo-software?utm_source=chatgpt.com)
30. [Auto Measure 3.0 | Kreo Software](https://help-takeoff.kreo.net/en/articles/11688721-auto-measure-30?utm_source=chatgpt.com)
31. [Getting Started with the Kreo API | Kreo Software](https://help-takeoff.kreo.net/en/articles/11688710-getting-started-with-the-kreo-api?utm_source=chatgpt.com)
32. [Takeoff Software for General Contractors | Togal](https://www.togal.ai/trades/gc?utm_source=chatgpt.com)
33. [Construction Takeoff Software for Estimators - Togal](https://www.togal.ai/?trk=test&utm_source=chatgpt.com)
34. [Quantity Takeoff Methods: Manual vs. Digital | Togal](https://www.togal.ai/blog/quantity-takeoff-methods-in-construction?utm_source=chatgpt.com)
35. [Forma Takeoff | Buy Official Forma Takeoff](https://www.autodesk.com/products/forma-takeoff/overview?linkId=72468146&mktvar002=1065768&utm_source=chatgpt.com)
36. [Forma Estimate | Buy Official Forma Estimate](https://www.autodesk.com/products/forma-estimate/overview?utm_source=chatgpt.com)
37. [Construction Takeoff Software | Procore](https://www.procore.com/fc/takeoff?utm_source=chatgpt.com)
38. [AI Construction Takeoff Software | DOST Analysis](https://www.dost.pro/en/ai_page?utm_source=chatgpt.com)
39. [Metr AI: AI takeoff software for quantity surveyors | Metr](https://www.metr-plan.com/en?utm_source=chatgpt.com)
40. [We Built an AI That Reads Blueprints Like an Estimator. Meet H1. | Handoff](https://www.handoff.ai/blog/handoff-h1-ai-takeoffs?trk=article-ssr-frontend-pulse_little-text-block&utm_source=chatgpt.com)
41. [HANDOFF LAUNCHES H1: THE FIRST AI MODEL FOR AUTONOMOUS BLUEPRINT TAKEOFFS](https://finance.yahoo.com/technology/ai/articles/handoff-launches-h1-first-ai-123000279.html?utm_source=chatgpt.com)
42. [AI Construction Estimating Software | Handoff AI Estimator](https://www.handoff.ai/instant-ai-estimates?utm_source=chatgpt.com)
43. [Nemetschek Group Announces Strategic Investment in Handoff, an AI Platform for Contractors](https://www.nemetschekgroup.com/en/news-media/ngroup-strategic-investment-handoff?utm_source=chatgpt.com)
44. [AI Construction Takeoff Software](https://www.eano.com/products/ai-takeoff-software?utm_source=chatgpt.com)
45. [Automated Construction Takeoffs | Takeoff Daddy](https://www.takeoffdaddy.com/use-cases/automated-takeoffs?utm_source=chatgpt.com)
46. [AI Construction Estimating Software | Takeoff Daddy](https://www.takeoffdaddy.com/construction-estimating?utm_source=chatgpt.com)
47. [AI Construction Takeoff & Cost Estimator | Ruh AI](https://www.ruh.ai/industrial/construction/takeoff-estimator?utm_source=chatgpt.com)
48. [AI Construction Takeoff & Estimating Software | Ruh AI](https://www.ruh.ai/?utm_source=chatgpt.com)
49. [AI Construction Estimating Software | Buildlr](https://buildlr.com/en/estimation-intelligence/?utm_source=chatgpt.com)
50. [Ploro AI - Electrical quotes from floor plans](https://www.ploroai.io/en?utm_source=chatgpt.com)
51. [Constract.io — ИИ-смета ремонта за 2 минуты](https://constract.io/?utm_source=chatgpt.com)
52. [Смета AI — смета из дизайн-проекта](https://www.smeta-ai.pro/?utm_source=chatgpt.com)
53. [СметаПро — Сервис смет на ремонт](https://www.ai-smeta-pro.ru/?utm_source=chatgpt.com)
54. [Создание сметы из проектной документации](https://www.simplysmeta.ru/help/createfrompd?utm_source=chatgpt.com)
55. [Расчет коммерческого предложения или тендерного ТЗ в ПростоСмета](https://simplysmeta.ru/blog/?id=23&utm_source=chatgpt.com)
56. [Смета по проекту за час от 5000 руб.](https://freesmetaonline.ru/beforeNewSmetaPlan?utm_source=chatgpt.com)
57. [Смета по чертежам — расчёт из проектной документации | Smetarubot](https://smeta-po-chertezham.ru/?utm_source=chatgpt.com)
58. [Калькулятор ремонта онлайн по планировке — Smetroom](https://smetroom.ru/?utm_source=chatgpt.com)
59. [Resmeta — CRM и ERP для управления строительством и ремонтом](https://www.resmeta.ru/?utm_source=chatgpt.com)
60. [Resmeta — CRM и ERP для управления строительством и ремонтом](https://resmeta.ru/?utm_source=chatgpt.com)
61. [smeta studio — Программа для составления строительных смет с ИИ и голосовым вводом](https://smetastudio.ru/?utm_source=chatgpt.com)
62. [Bau4You - Цифровая платформа для строительства](https://www.bau4you.co/bauai?utm_source=chatgpt.com)
63. [Bau4You - Цифровая платформа для строительства](https://bau4you.co/features/ai?utm_source=chatgpt.com)
64. [Ведомость объёмов работ по чертежам DWG в Excel — +Альянс Объёмы - +Альянс](https://plus-aliance.ru/solutions/automation/obemy/?utm_source=chatgpt.com)
65. [Смета с помощью нейросети: ИИ-подбор расценок по ВОР | Сметрикс](https://smetrix.ru/smeta-neiroset/?utm_source=chatgpt.com)
66. [ИИ для сметчика: разбор строк ВОР и проверка результата | Сметрикс](https://smetrix.ru/guides/ii-dlya-smetchika/?utm_source=chatgpt.com)
67. [Стилист — смета и визуализация ремонта от нейросети Рук за минуты](https://prm.hands.ru/stylist/?utm_source=chatgpt.com)
68. [Федеральные сметные цены на материалы, изделия, конструкции и оборудование, применяемые в строительстве ФССЦ 81-01-2001](https://minstroyrf.gov.ru/trades/dwd-state-fer.php?ID=113&utm_source=chatgpt.com#page=1)
69. [МЕТОДОЛОГИЧЕСКИЕ ПОЛОЖЕНИЯ ПО РАСЧЕТУ](https://rosstat.gov.ru/free_doc/new_site/prices/stroit/meta.htm?utm_source=chatgpt.com)
70. [XBuild Raises $19M Series A; Launches AI-Powered Residential Roofing Estimate Product](https://www.prnewswire.com/news-releases/xbuild-raises-19m-series-a-launches-ai-powered-residential-roofing-estimate-product-302664721.html?utm_source=chatgpt.com)
71. [<table id="e1">](https://www.rics.org/content/dam/ricsglobal/documents/standards/NRM1_Oct2022.pdf?utm_source=chatgpt.com#page=45)
72. [AI-Based Fully Automated General Contractor Takeoff Software](https://www.ibeam.ai/general-contractor-software?utm_source=chatgpt.com)
73. [Tech heads. Talk to me about take off / estimating software.](https://www.reddit.com/r/quantitysurveying/comments/1jnym6e/tech_heads_talk_to_me_about_take_off_estimating/?utm_source=chatgpt.com)
74. [Experience with TOGAL.AI - Estimating with "AI"](https://www.reddit.com/r/estimators/comments/1ajicqk/experience_with_togalai_estimating_with_ai/?utm_source=chatgpt.com)
75. [Using Togal.AI for estimating](https://www.reddit.com/r/estimators/comments/1ljkj48/using_togalai_for_estimating/?utm_source=chatgpt.com)
76. [RICS NRM: New Rules of Measurement](https://www.rics.org/profession-standards/rics-standards-and-guidance/sector-standards/construction-standards/nrm?utm_source=chatgpt.com)
77. [10S-90: Cost Engineering Terminology](https://library.aacei.org/terminology/welcome.shtml?code_entry=MANAGEMENT_RESERVE&sub=Get+Definition&utm_source=chatgpt.com)
78. [Skills and Knowledge of Cost Engineering, Sixth Edition](https://web.aacei.org/docs/default-source/toc/toc_sk6.pdf?utm_source=chatgpt.com#page=21)
79. [42R-08: Risk Analysis and Contingency Determination Using Parametric Estimating](https://web.aacei.org/docs/default-source/toc/toc_42r-08.pdf?utm_source=chatgpt.com#page=4)
80. [Takeoff & Estimating with an AI Agentic Workflow — Kreo Software](https://www.kreo.net/solutions/ai-agentic-workflow-for-takeoff-and-estimating?utm_source=chatgpt.com)
81. [Introducing the Beam AI Agent for Construction](https://www.ibeam.ai/blog/introducing-beam-ai-agent-our-next-generation-of-construction-ai?utm_source=chatgpt.com)
82. [Rudus: AI Takeoffs for Concrete](https://www.ycombinator.com/companies/rudus?utm_source=chatgpt.com)
83. [How Beam AI Automates Paving Takeoffs and Estimates| Trade Demo - YouTube](https://www.youtube.com/watch?v=Lep2dK7l-TE&utm_source=chatgpt.com)
84. [AI-based Utility Takeoff and Estimating Software in Action | Beam AI Trade Demo - YouTube](https://www.youtube.com/watch?v=e6HQdqL1Nyc&utm_source=chatgpt.com)
