// English catalog copy, indexed by the stable work ID and source-link order.
const englishWorks = {
  "valley": [
    "A valley at sunrise, from a line drawing",
    "A simple mountain sketch sets the perspective for a photographic landscape.",
    "Follow the river bend, horizon and tree crown across both images. Texture and light change substantially, while those three landmarks remain recognizable.",
    "The drawing is supplied as an editing input. The instruction fixes the layout, proportions and perspective, and leaves material and lighting choices to the model. Drag the slider in this case to inspect the result.",
    [
      "Notebook: sketch-to-image edit"
    ],
    [
      "Input drawing",
      "Full-size result"
    ],
    "Complete image-editing prompt"
  ],
  "pancake": [
    "Give a skull pancake a pair of berry eyes",
    "Feed the first image back to the model and check five localized edits at once.",
    "Compare the eye sockets, the new cookie plate and the figures in the background. Both the input and the edited result are preserved.",
    "The first pass creates the breakfast scene. The second supplies that image and asks for strawberries, blackberries, mint, a cookie plate and people in the background.",
    [
      "Both prompts and calls"
    ],
    [
      "Before the edit",
      "After the edit"
    ]
  ],
  "mascot": [
    "One banana, two holidays",
    "A single character reference branches into a hammock scene and a surfing scene.",
    "Compare the face, smile, limbs and glossy yellow material. Each scene has its own branch, and the creator records how the base was selected.",
    "The author chose one of five base characters, refined its background and then produced both scenes from the same reference.",
    [
      "Base character",
      "Background refinement",
      "Hammock branch",
      "Surfing branch"
    ],
    [
      "Hammock result",
      "Surfing result"
    ],
    "Surfing branch · use with the character reference"
  ],
  "qwen": [
    "Seven release dates on two timelines",
    "A long Chinese prompt lays out parallel tracks for image generation and editing.",
    "The image places three dates on the top track and four below. Dotted connectors make it possible to check the text and release sequence label by label.",
    "The source specifies the title, axes, node text and placement. The full-size image is hosted by the upstream team.",
    [
      "Chinese prompt and matching output"
    ],
    [
      "Open the original timeline"
    ],
    "Original Chinese timeline prompt"
  ],
  "sunlight": [
    "The sunlight courier",
    "A two-page, four-panel comic with published shot prompts and final lettering.",
    "The four panels share one courier. Compare the character’s hair, clothes and parcel across shots in the final PDF.",
    "Panel generation and lettering are separate steps. The open workflow includes the prompts and sample; the finished comic is linked on the author's site.",
    [
      "Full workflow",
      "First-panel prompt",
      "All panel prompts"
    ],
    [
      "Read the two-page comic"
    ]
  ],
  "editday": [
    "From a flash-lit street to a sunny afternoon",
    "Change the light while preserving the person, gesture and storefront.",
    "Compare the banana in the subject’s hand, gaze direction and shop edges. The author selected the third of four daylight candidates.",
    "The first prompt generates the flash-lit input. The edit references it and explicitly lists the character and street details to preserve.",
    [
      "Night-scene prompt",
      "Daylight edit prompt"
    ],
    [
      "Nighttime input",
      "Daylight output"
    ],
    "Daylight edit · use with the nighttime image"
  ],
  "coffee": [
    "Translate a coffee-machine cutaway",
    "Diagram the grinding and heating path, then translate the labels while retaining the layout.",
    "Both the English and Spanish images are published. Compare component placement, leader lines and lettering to inspect the second pass.",
    "The first prompt lists the components. The translation instruction uses the previous infographic as image input. The example demonstrates layout and editing behavior.",
    [
      "Generation and translation instructions"
    ],
    [
      "English infographic",
      "Spanish infographic"
    ],
    "Second step · translate the labels"
  ],
  "fugue": [
    "A three-voice fugue in D minor",
    "Trace a compositional brief to a MIDI program, synthesized recording and printed score.",
    "The piece lasts about 72 seconds. Follow the flute, oboe and bassoon parts in the score while listening to how the three voices interact.",
    "A base instruction and a form specification generate a MIDI-writing program. Audio and notation are post-processed from MIDI. The project discloses retries after compilation failures.",
    [
      "Base composition prompt",
      "Fugue form specification"
    ],
    [
      "Listen to the recording",
      "Open the complete score"
    ]
  ],
  "estate": [
    "A chart atlas of property transactions",
    "One real-estate dataset becomes relationship plots, annual trends and regional comparisons.",
    "The released animation shows reference lines for sales and valuations, annual medians, small multiples by town and a density heatmap.",
    "The README pairs the task and workflow family with its output. Basic and enhanced configurations are public. The exact run variant and input CSV are not supplied with this sample.",
    [
      "Task and output pairing",
      "Basic workflow",
      "Enhanced workflow"
    ],
    [
      "Watch the chart sequence"
    ]
  ],
  "ink": [
    "A blind playthrough of Ink and Echo",
    "An AI player reads the interface, takes notes and issues commands in a turn-by-turn record.",
    "The run reaches five milestones across four rooms in eighteen turns. Read each turn to see which clue prompted the next move.",
    "The curated artifact is the AI player's run through a human-authored adventure. Sonnet 4.5 plays, while Haiku 4.5 runs the game.",
    [
      "Player prompt template"
    ],
    [
      "Read the playthrough",
      "Inspect the run record"
    ]
  ],
  "waterfall": [
    "A two-second overhead waterfall shot",
    "The water moves while the surrounding cliffs remain recognizable.",
    "Inspect the twenty frames of the 512 × 512 sample. White water and dark cliff edges remain visible throughout the short overhead shot.",
    "The description is line two of the v1.0 prompt list. The release README identifies the demo; the output is pinned separately in the project's demo repository.",
    [
      "Original shot description",
      "Release and sample pairing"
    ],
    [
      "Play the original clip"
    ],
    "Shot description"
  ],
  "poster": [
    "A three-column poster for SegDINO3D",
    "A paper-analysis workflow produces a conference poster with charts and a process diagram.",
    "The project identifies this poster as a system sample. Beneath its title, three columns organize the material; the central bar chart and lower diagram can be traced back to the paper.",
    "The released material covers analysis instructions and the layout workflow. A full transcript of this individual run is not published. Figures are linked in their original context.",
    [
      "Paper-analysis instructions",
      "Figure templates",
      "Project-to-sample pairing"
    ],
    [
      "Open the conference poster"
    ]
  ],
  "flux-arrow": [
    "From a map arrow to a bridge-side view",
    "The input is a map with a red arrow. A short instruction asks what the arrow sees.",
    "Locate the arrow in San Francisco Bay, then inspect the red towers, suspension cables and water in the resulting Golden Gate Bridge scene. The image illustrates the sightline; it is not a measured geographic reconstruction.",
    "The local prompt-upsampling guide publishes the instruction and both images in one table. The workflow uses a vision-language model with FLUX.2 [dev]; the model weights have separate terms.",
    [
      "Local upsampling and paired example"
    ],
    [
      "Input map",
      "Bridge image"
    ]
  ],
  "ruby-pendant": [
    "Adding a ruby pendant in a flower garden",
    "A small edit comes with the source portrait, the reformulated instruction and the finished result.",
    "In the first row of the result sheet, a pendant appears above the dark dress. Compare the clothing, subject and floral background against the input. The row also records the model’s more specific description of the chain and its placement.",
    "The example passes 0000.jpg and a short edit request to Step1X-Edit. The code exposes the reasoning and reflection settings and the seed, immediately followed by the authors’ results.",
    [
      "Editing instruction, settings and result"
    ],
    [
      "Original input",
      "Author’s results, first row"
    ]
  ],
  "mix-controlnets": [
    "A pose skeleton and a scribble share one canvas",
    "One control image positions the person; the other sketches a cat riding a scooter.",
    "The control sheet places a standing skeleton on the left and outlines the cat and scooter on the right. Both appear in the result, down to the handlebar and wheels. The JSON contains both control models and the text-conditioning nodes.",
    "The official template repository preserves this Mixing ControlNets example. Its documentation explicitly uses the example to explain the match between a workflow run and its thumbnail. The template license is separate from model and asset rights.",
    [
      "Complete node workflow",
      "Documented output-to-thumbnail pairing"
    ],
    [
      "Pose and scribble inputs",
      "Finished frame"
    ]
  ],
  "depth-tigers": [
    "Two cats on a sofa become two tigers",
    "A two-word prompt changes the animals while depth conditioning preserves their arrangement.",
    "The animals occupy opposite sides, the right-hand head points downward, and the red upholstery remains. The stripes, fur and head shapes change with the prompt.",
    "The tutorial supplies the positive and negative prompts, picture and editing strength of 0.7. The pipeline estimates depth from the input when none is provided. The photographs and results are linked at source.",
    [
      "Prompt and editing call"
    ],
    [
      "Paired input and output",
      "Official illustrated tutorial"
    ]
  ],
  "instrument-multiview": [
    "Can you find the same instrument in a second view?",
    "The drum surface, drum neck, cajón and guitar become four anonymous labels to locate from another angle.",
    "The first pass returns four coordinates. In the second view, the saved response relocates a, b and d and marks c as out of frame. Both coordinate lists and visual overlays are stored in the executed notebook for inspection.",
    "The second call takes the first view and its returned coordinates, the new view, and a visibility-and-position prompt. The artifact demonstrates cross-view correspondence, not mesh reconstruction.",
    [
      "Both prompts and stored outputs"
    ],
    [
      "Inspect the second-view coordinates and overlay"
    ]
  ],
  "cat-dog-story": [
    "Cutting three illustrated scenes into a narrated chase",
    "A cat-and-dog theme becomes a scene plan, narration, artwork and a finished short.",
    "The notebook stores three generated illustrations and an embedded MP4. A garden gives way to a mushroom house and then a rainbow slide into a pool. Compare each printed scene prompt to its corresponding still and narration.",
    "A structured prompt writes the three scenes. An image model illustrates them, the audio interface creates narration, and MoviePy edits still frames and audio into an illustrated sequence.",
    [
      "Story prompt, scene generation and edit"
    ],
    [
      "Play the MP4 saved in the notebook"
    ]
  ],
  "orthocenter": [
    "The auxiliary point that unlocks a proof",
    "Follow a language model's construction from two known altitudes to a nine-step proof.",
    "The published log records an unsuccessful initial deduction, the model's proposal to add E at the intersection of AC and BD, and the symbolic solver's conclusion that AD is perpendicular to BC. All nine numbered deductions are available for inspection.",
    "The problem is written in a formal geometry language. The program renames H to D and builds the model prefix; the symbolic solver handles the deduction after the proposed construction. The cover is our own diagram of the stated premises. The source distinguishes CC BY 4.0 materials from Apache-2.0 software.",
    [
      "Original formal problem",
      "Model prefix and answer"
    ],
    [
      "Inspect the nine-step proof"
    ]
  ],
  "openevolve-circles": [
    "Fit 26 circles inside a unit square",
    "Two phases of prompts leave behind an executable construction and a recorded score.",
    "The run record gives a total radius of 2.635977394746595 at iteration 206. The supplied evaluator checks overlaps and boundaries separately from the objective.",
    "The first phase explores layouts and the second refines the constructor. The release preserves system instructions, the evaluator and the best submitted program.",
    [
      "First-phase system prompt",
      "Second-phase instructions"
    ],
    [
      "Best construction",
      "Recorded score",
      "Verification procedure"
    ]
  ],
  "deer-titanic": [
    "Seven charts from 891 passenger records",
    "An open-ended question leads to a preserved thread, numerical summary and seven figures.",
    "The summary records 342 survivors among 891 passengers, with counts and denominators for all three classes. Compare those figures with the class and gender charts.",
    "The user asked for interesting findings in the supplied dataset. The demo thread records the analysis and the output directory contains separate fare, age, family-size and correlation figures.",
    [
      "User request and demo thread"
    ],
    [
      "Survival by class and gender",
      "Numerical summary",
      "All seven charts"
    ]
  ],
  "paperbanana-self": [
    "A diagramming system draws its own workflow",
    "The authors publish the example methods text, caption, planning instructions and finished method diagram.",
    "The project page identifies the diagram as system-generated. Locate the linear planning phase on the left and the visualizer–critic refinement loop on the right, then compare them with the caption.",
    "Method text and a caption guide the planner; retrieval, planning, styling, visualization and critique have separate roles. A complete run log for this particular figure is not published.",
    [
      "Methods input and caption",
      "Diagram planner prompt"
    ],
    [
      "Finished diagram",
      "Authors’ attribution"
    ]
  ],
  "mistral-paper-annotations": [
    "Annotate a paper and its figures separately",
    "One PDF yields authors and a summary alongside typed image descriptions and bounding boxes.",
    "The saved output contains the paper title, author list and figure coordinates. A later cell embeds figures back in the document, making fields inspectable against their page regions.",
    "Pydantic field descriptions specify separate document and image schemas. The executed notebook requests OCR annotations on the selected pages and renders the results together.",
    [
      "Document and image field instructions"
    ],
    [
      "Executed annotation notebook",
      "Source PDF"
    ]
  ],
  "gemini-cupcake-boxes": [
    "Locate cupcakes by their toppings",
    "The notebook preserves the input photo, per-object JSON and rendered boxes.",
    "The output contains 13 boxes, with labels distinguishing pink frosting, multicolored sprinkles and eye decorations. Inspect each overlay against the photograph to spot both matches and boundary errors.",
    "System instructions request labeled bounding boxes. The user specifies topping descriptions; a plotting function maps normalized coordinates back onto the image.",
    [
      "Bounding-box instructions",
      "Cupcake request"
    ],
    [
      "Input, coordinates and rendered overlay"
    ]
  ],
  "claude-chart-crossreading": [
    "Cross-read four charts on a single annual-report page",
    "One PDF page covers sales volume, revenue, markets and vending machines; three questions require progressively more cross-reading.",
    "The saved answer reads 2020 revenue as $5.587 billion, then subtracts 4 from 311 to obtain 307 additional markets. The final question combines 2016 revenue and units sold, allowing an independent calculation.",
    "The notebook supplies the report page as document input, asks for a one-sentence description, then asks for a value, a difference and revenue per unit. The third-party source is linked upstream.",
    [
      "Three questions"
    ],
    [
      "Saved answers and calculations",
      "Original chart page"
    ]
  ],
  "hf-malm-retrieval": [
    "Find the assembly crew size in furniture manuals",
    "The retrieval pipeline ranks manual pages, preserves the page images, then passes them to a vision model.",
    "For the MALM question, the notebook saves three ranked pages and scores, their page images and the answer “two people.” Inspect the visual evidence before judging the answer.",
    "ColPali retrieves indexed document-page images. The question and selected pages then go to Qwen2-VL. The illustrations remain in the source manuals, linked in their original context.",
    [
      "Question and retrieval code",
      "Complete multimodal workflow"
    ],
    [
      "Inspect the selected pages and saved answer"
    ]
  ],
  "sora-fridge-edit": [
    "A creature steps out of a desert fridge",
    "One still sets the scene. A second prompt changes the creature’s color.",
    "Both clips are playable. The sand, horizon and fridge remain recognizable; the creature turns orange and its position also shifts.",
    "The first prompt animates a reference frame. The edit uses the original clip; the guide publishes both versions side by side.",
    [
      "Reference frame and motion prompt",
      "Original clip and edit instruction"
    ],
    [
      "Original purple creature",
      "Orange edit"
    ]
  ],
  "sofa-three-refs": [
    "Replace a sofa with three reference images",
    "One reference fixes the room, another supplies the sofa, and a third supplies its occupant.",
    "The 2048 × 2048 PNG contains prompt and workflow metadata. The pale upholstered sofa and dark coat are visible in the result, and the embedded edit instruction matches the template.",
    "Three reference images feed a FLUX.2 editing node. The original PNG preserves run-specific parameters, which can differ from the current template defaults.",
    [
      "Three-reference workflow and prompt"
    ],
    [
      "Original PNG with run metadata",
      "Original room",
      "Target sofa"
    ]
  ],
  "japanese-bento-labels": [
    "Label a nine-part bento in Japanese and English",
    "Identify the food, localize each item and supply its Japanese name and English translation.",
    "The saved response includes nine bounding boxes and an embedded PNG overlay. Inspect the onigiri, taiyaki and sakuramochi labels against their positions.",
    "Gemini returns normalized boxes and bilingual labels. A separate plotting function paints them onto the input image.",
    [
      "Original bilingual localization prompt"
    ],
    [
      "Nine boxes and the saved overlay",
      "Full executed notebook"
    ]
  ],
  "felt-robot-mountain": [
    "A felt robot climbs a mountain, then takes a nap",
    "An archived blue toy becomes a character reference for a series of connected mountain scenes.",
    "The author publishes an animated graph of the source and derived images. Trace the climbing, bridge and hammock variants and compare the silhouette, felt texture and placement of the peaks.",
    "New scenes reference both the character sheet and a preceding image. The last prompt replaces the bridge with a hammock and closes the robot’s eyes. The notebook also shows how to save parent asset IDs and prompts.",
    [
      "Character reference and scene dependencies",
      "Hammock prompt"
    ],
    [
      "Author’s animated output graph"
    ]
  ],
  "diving-helmet": [
    "A brass diving helmet with a patina",
    "A written object description becomes a textured model with a porthole, grilles and a wooden crate.",
    "The front porthole, paired side grilles and neck flange are visible from different angles. The textured GLB contains 497,814 triangles. Rotate it to inspect the silhouette.",
    "The prompt specifies aged brass, a glass porthole and a wooden crate. The workflow requests 500,000 triangles and its save node names the published GLB.",
    [
      "Inspect the generation and save nodes"
    ],
    [
      "Open the 3D object (GLB)"
    ],
    "Full English prompt for the diving helmet"
  ],
  "fable-mist": [
    "Mist-Locked Mountain Gate",
    "Seven playtests informed the workflow behind a playable mountain scene.",
    "The gameplay recording shows distinct layers of grass, rock and fog. The creator reserves rights in the demo artwork, audio and writing. The links open the original game and recording.",
    "The author distilled this production into a skill with checks for assets, animation, playtesting and packaging.",
    [
      "Read the complete skill",
      "Workflow and game rights"
    ],
    [
      "Play the game",
      "Watch the creator’s recording"
    ]
  ],
  "fable-littlecity": [
    "Little City, a hand-drawn town built from blocks",
    "A production plan addressed to a team of agents leads to a town you can build yourself.",
    "The harbour basin, lighthouse and rows of houses are legible in the finished scene. The live game lets you place blocks. Night and snow views show how the drawing holds together under different conditions.",
    "The plan assigns generators to agents, names the design sections they must read and specifies visual checks. The implementation and published views are in the same repository.",
    [
      "Read the agent production plan"
    ],
    [
      "Build a town",
      "View the harbour screenshot"
    ]
  ],
  "fable-rain-dock": [
    "Drawing rust and puddles on a rainy dock",
    "The prompt forbids image files and asks for concrete, corrugated steel, rubber and wood.",
    "The screenshot shows corrugations, vertical rust stains, stacked pallets and a rubber tyre. The interactive viewer and its saved HTML can be inspected alongside the prompt.",
    "The creator isolated materials as experiment 02. The prompt calls for procedural textures and reflections and specifies the destination HTML file.",
    [
      "Read the material prompt",
      "Read the shared system prompt"
    ],
    [
      "Open the material viewer",
      "Inspect the pinned viewer",
      "View the container screenshot"
    ]
  ],
  "fable-kuzushi": [
    "Reading a seven-hit combo in one frame",
    "The project publishes instructions for agents, design notes and a repeatable screenshot procedure.",
    "In the grey courtyard the white arrowhead, red slash, radial speed lines and seven-hit counter stay distinct. The playable game and frame come from the publishing project.",
    "The initial game commit includes AGENTS.md, which directs agents to the design rules and fixed-step capture tools. This entry documents those project instructions.",
    [
      "Read the agent instructions",
      "Read the capture procedure"
    ],
    [
      "Play KUZUSHI",
      "View the seven-hit frame"
    ]
  ],
  "cad-01-twisted-hex-vase": [
    "A hexagon that twists into a vase",
    "A narrowing hexagonal shell turns through 120 degrees from base to mouth.",
    "The elevated view reveals the hollow opening. As it revolves, the six facets take turns catching the light and the rim retains its corners.",
    "CADAM turns the dimensioned brief into parametric OpenSCAD. The project renders its orbit from the model and publishes both alongside the original request.",
    [
      "Read the design prompt"
    ],
    [
      "View the orbit",
      "Inspect the editable model"
    ],
    "Original design brief"
  ],
  "cad-02-knurled-control-knob": [
    "A knurled knob with a readable pointer",
    "A raised indicator shares a single part with a diamond-textured grip.",
    "Two sets of diagonals meet around the rim. A pale raised mark runs across the dark cap. The model also exposes shaft and set-screw dimensions.",
    "CADAM turns the dimensioned brief into parametric OpenSCAD. The project renders its orbit from the model and publishes both alongside the original request.",
    [
      "Read the design prompt"
    ],
    [
      "View the orbit",
      "Inspect the editable model"
    ],
    "Original design brief"
  ],
  "cad-04-honeycomb-bracket": [
    "A honeycomb cut through both bracket faces",
    "One dimensioned brief sets flange size, mounting holes and the inside corner.",
    "Both perpendicular blue plates have open hexagonal cells. In the face-on view the round mounting holes stand apart from the honeycomb field.",
    "CADAM turns the dimensioned brief into parametric OpenSCAD. The project renders its orbit from the model and publishes both alongside the original request.",
    [
      "Read the design prompt"
    ],
    [
      "View the orbit",
      "Inspect the editable model"
    ],
    "Original design brief"
  ],
  "cad-09-herringbone-planetary-gearbox": [
    "Reading a planetary gear stage by colour",
    "Three planet gears surround a sun gear within an internal ring.",
    "The blue outer ring and pale carrier stay distinct as the assembly turns. The editable source specifies 18 teeth on both sun and planets and 54 on the ring.",
    "CADAM turns the dimensioned brief into parametric OpenSCAD. The project renders its orbit from the model and publishes both alongside the original request.",
    [
      "Read the design prompt"
    ],
    [
      "View the orbit",
      "Inspect the editable model"
    ],
    "Original design brief"
  ],
  "music-orchestral": [
    "Between Mountain and Tide",
    "A short orchestral brief leads to nearly 96 seconds of music.",
    "The first page separates fifteen parts. Oboe and viola are active early while the trumpet waits. The recording grows stronger toward the end, and a five-page score lets you follow its entries.",
    "The common prompt asks for code that writes MIDI. A second instruction sets the form. The author derives the score and performance from that MIDI. The cover plots the recording’s amplitude.",
    [
      "Composition prompt",
      "Form instruction"
    ],
    [
      "Play the recording",
      "Read the score"
    ]
  ],
  "music-postmodern": [
    "Channel Surfing",
    "Piano, strings and clarinet share one page of contrasting material.",
    "Piano chords, sustained strings and brief clarinet phrases occupy separate staves. The roughly 64-second recording alternates sharply between levels of intensity and repeated patterns.",
    "The common prompt asks for code that writes MIDI. A second instruction sets the form. The author derives the score and performance from that MIDI. The cover plots the recording’s amplitude.",
    [
      "Composition prompt",
      "Form instruction"
    ],
    [
      "Play the recording",
      "Read the score"
    ]
  ],
  "banana-four-labels": [
    "Four labels on a banana",
    "The brief specifies one object, four leader lines and the words on their ends.",
    "Four thin lines lead to the stalk, peel, exposed fruit and tip. The headline and callouts have distinct sizes against the dark field.",
    "The 2K prompt file records the choice of the second of two candidates.",
    [
      "Original prompt and selection"
    ],
    [
      "View the labelled diagram"
    ]
  ],
  "banana-travel-poster": [
    "A crescent island on a travel poster",
    "A vintage print brief calls for two lines of lettering and a particular island silhouette.",
    "BANANA ISLAND sits along the top. Palm silhouettes flank a white sail between the orange sun and crescent shore, with the same limited palette across sky and water.",
    "The prompt specifies a 4:5 frame, 1950s travel illustration and a hierarchy of lettering. Its header records the chosen candidate.",
    [
      "Original prompt and selection"
    ],
    [
      "View the poster"
    ]
  ],
  "banana-cart": [
    "A belted banana in a shopping cart",
    "A supermarket snapshot hangs its visual joke on the tiny buckle of a shopping cart.",
    "Red webbing meets across the peel and pins the banana to the child seat. The receding wire grid leads into a tiled aisle.",
    "The brief sets a vertical phone-camera view, placement of the strap and a shelf-lined background, then records the choice from two candidates.",
    [
      "Original prompt and selection"
    ],
    [
      "View the cart photograph"
    ]
  ],
  "portrait-style-edit": [
    "From painted shadow to cel shading",
    "Two treatments use the same over-the-shoulder pose with different edges and colour fields.",
    "The blue and yellow headwrap, turned head and bright earring remain readable. The soft painted shadow on the cheek becomes a bounded field of flat colour.",
    "The instruction is keyed to input 0003.png. The repository publishes the result under the same filename in its English-output directory.",
    [
      "Edit instruction keyed by input filename"
    ],
    [
      "Painted input",
      "Cel-shaded output"
    ]
  ],
  "train-to-plane-poster": [
    "Changing TRAIN to PLANE on a vintage poster",
    "A one-word edit can be inspected against the surrounding display type.",
    "The lower line changes from SNOW TRAIN to SNOW PLANE. The skier’s red shirt, blue field and headline above still line up across the pair.",
    "A filename maps the English replacement instruction to the source poster and its numbered export.",
    [
      "Edit instruction keyed by input filename"
    ],
    [
      "Original poster",
      "Poster with replacement lettering"
    ]
  ],
  "lava-two-references": [
    "A mirror selfie meets a glowing lava pool",
    "The creator combines a self-portrait and a fantasy environment as two references.",
    "The original portrait and lava ring are visible in the paired inputs. In the composite the figure raises both arms, and orange light reaches the clothing and arms from below.",
    "The prompt assigns subject, position, gesture and lighting, then passes both references in that order.",
    [
      "Prompt and generation steps"
    ],
    [
      "Two inputs",
      "Composite"
    ]
  ],
  "cherry-four-media": [
    "Two cherry trees in four media",
    "Four panels trace the same tree pair and path across different media.",
    "Both trees arch over a central path in each panel. Dense paint, a pale wash, violet digital light and graphite marks distinguish the four treatments.",
    "The workflow configures a 2×2 grid and gives one prompt naming oil, watercolour, digital art and pencil.",
    [
      "Prompt and generation steps"
    ],
    [
      "View the original grid"
    ]
  ],
  "kitten-wardrobe": [
    "Assigning three kittens separate wardrobes",
    "A left–centre–right brief tests whether wardrobe attributes migrate between subjects.",
    "From left to right, the image shows denim overalls and cap, a pale beard and monocle, and magenta-green fur with a jersey. All three share the bed; the requested eye colours are harder to verify.",
    "The prompt lists attributes per subject before setting shared poses, interior and lighting.",
    [
      "Prompt and generation steps"
    ],
    [
      "View the three-kitten portrait"
    ]
  ],
  "flux-recursive-meme": [
    "A robot makes a meme about making memes",
    "A recursive joke supplies the seed for an upsampled prompt.",
    "A robot faces a blue monitor filled with progressively smaller panels. Speech bubbles and captions above and below the scene give the visual recursion a reading order.",
    "The guide pairs the seed instruction with its API-based upsampling mode and output. The expanded wording for this run is not published.",
    [
      "Prompt and generation steps"
    ],
    [
      "View the recursive meme"
    ]
  ],
  "sailor-net": [
    "Mending a net in coastal daylight",
    "A portrait brief sets camera height, weather, gesture and texture.",
    "Netting crosses the foreground as the sailor bends his head. His striped shirt folds at the waist and the dog sits by his elbow; skin, rope and fabric have different textures.",
    "The generation brief asks for the feel of 35 mm film, a 50 mm lens, a medium close-up and soft coastal daylight.",
    [
      "Prompt and generation steps"
    ],
    [
      "View the sailor portrait"
    ]
  ],
  "cat-home-comic": [
    "Four panels of a cat at home",
    "A door, a sofa and the cat’s changing posture carry a four-beat story.",
    "The owner leaves, the door clicks, the cat sprawls on the couch and finally sits upright by the door. The stripe pattern ties the four moments together.",
    "The prompt assigns departure, discovery, indulgence and reset to separate panels. The output arranges those beats in a two-by-two grid.",
    [
      "Prompt and generation steps"
    ],
    [
      "Read the four-panel strip"
    ]
  ],
  "market-ui": [
    "A farmers market in one phone screen",
    "Vendors, specials, location and hours share a single small screen.",
    "Inside the phone frame, a compact vendor list gives way to two side-by-side specials and then location and hours. Each section uses a distinct hierarchy.",
    "The prompt defines the information architecture and asks for a white field, natural accents and a phone frame. The result is a static mockup.",
    [
      "Prompt and generation steps"
    ],
    [
      "View the mobile mockup"
    ]
  ],
  "arcade-motorcycle": [
    "An arcade palette for a pixel motorcycle",
    "A space-arcade title screen supplies the visual language for a new rider.",
    "The saturated blue, orange and red of the original reappear on the helmet, jacket and exhaust. Stair-stepped pixels define the tyres and handlebars.",
    "One edit instruction requests the reference style and places the rider and motorcycle on white.",
    [
      "Prompt and generation steps"
    ],
    [
      "Arcade reference",
      "Pixel rider"
    ]
  ],
  "museum-try-on": [
    "Trying on an outfit in a museum",
    "A portrait and three product shots specify a clothing change within one scene.",
    "The beige blazer, white top and grey boots appear together in the output. The crossed-arm pose, gallery sculpture and framed painting remain recognisable in place.",
    "The prompt preserves proportions and camera view while adapting the garments to the pose, shadows and ambient colour.",
    [
      "Prompt and generation steps"
    ],
    [
      "Original portrait",
      "Blazer reference",
      "Top reference",
      "Boots reference",
      "Try-on result"
    ]
  ],
  "sunset-billboard": [
    "A shampoo billboard at sundown",
    "A product shot and one required line of copy anchor a highway scene.",
    "The peach bottle occupies the left side; Fresh and clean is legible on the right. The roadside support, highway and distant sunset give the billboard a plausible scale.",
    "The prompt supplies the product photograph and calls for the exact copy once in bold, high-contrast sans serif.",
    [
      "Prompt and generation steps"
    ],
    [
      "Product photograph",
      "Billboard result"
    ]
  ],
  "toy-plane-pack": [
    "Blister packaging for a toy propeller plane",
    "The brief designs the toy silhouette, clear plastic cover and edition lettering together.",
    "The clear blister reveals a red-and-yellow body, front propeller and wheels. A red header ribbon echoes the toy, and plastic reflections separate the cover from its contents.",
    "The notebook separates the character description and edition copy, then places both into a packaging and photography brief.",
    [
      "Prompt and generation steps"
    ],
    [
      "View the packaged plane"
    ]
  ],
  "forest-book-continuation": [
    "A second page for a green-hooded hero",
    "A character introduction becomes the visual reference for a snowy rescue scene.",
    "The green hood, brown boots, belt and facial proportions carry across both illustrations. In the second, the hero crouches by a fallen tree as the warm woodland turns snowy.",
    "The first prompt establishes character and medium. The edit call loads that illustration and specifies a new season and gesture for the same hero.",
    [
      "Character introduction prompt",
      "Story continuation prompt"
    ],
    [
      "Character introduction",
      "Snowy continuation"
    ]
  ],
  "kitchen-wood-chairs": [
    "A wooden-chair swap in one kitchen",
    "An everyday kitchen photo becomes a test of a local furniture edit.",
    "The glass table, pendant light, fridge and window frames anchor the comparison. Brown wood chairs take the place of the white shells, with shadows visible beneath the legs.",
    "The edit specifies wood and asks to retain the original camera, lighting and objects around the chairs.",
    [
      "Prompt and generation steps"
    ],
    [
      "Original kitchen",
      "Wooden-chair result"
    ]
  ],
  "comfy-blue-hour": [
    "A terrace at blue hour",
    "Turn a sunlit architectural photograph into an evening view.",
    "The chairs, breakfast bar and opening align with the input. A deep blue sky sets off the amber kitchen, with the wall edges still legible.",
    "The edit pairs the daytime terrace with instructions for blue-hour exposure, warm windows and controlled glare.",
    [
      "Prompt at node 3"
    ],
    [
      "View the published image",
      "Daytime terrace"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-label-to-shelf": [
    "From bottle label to shelf display",
    "Carry the illustrated label from one reference bottle onto a family of products.",
    "The blue, white and orange figures recur on the label, tall carton and tote. A wineglass and tabletop establish the scale of the display.",
    "The edit specifies the original bottle as the hero and asks for coordinated packaging in its illustration style.",
    [
      "Prompt at node 14"
    ],
    [
      "View the published image",
      "Bottle reference"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-eternal-muse": [
    "A classical collage for a magazine cover",
    "Build a cover hierarchy from ivory paper, layered busts and two blocks of type.",
    "The blindfolded bust sits in front of two offset profiles. A large serif masthead and a navy caption block read at different scales against the ivory ground.",
    "The generation prompt separately describes the paper, central sculpture, collage and placement of type.",
    [
      "Prompt at node 1"
    ],
    [
      "View the published image"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-graphite-grip": [
    "Two new surfaces on a controller",
    "Replace carbon-fibre weave with a satin graphite finish on the side grips.",
    "The original left grip has diagonal weave. In the edited view the reflection runs across a smooth surface, with the sticks and directional pad in the same positions.",
    "The structured instruction isolates the two side panels and describes their material, finish and colour.",
    [
      "Prompt at node 3"
    ],
    [
      "View the published image",
      "Original controller"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-cloud-hat": [
    "A hat suspended in a cloud",
    "Replace a sitter’s head with a cloud while retaining a hat and collar as visual anchors.",
    "The cloud sits above the collar of the beige suit, and a brown brim remains visible inside it. The yellow tie and plain blue sky hold the rest of the composition together.",
    "One generation describes the suit, sky and the hat that must remain visible inside the cloud.",
    [
      "Prompt at node 27"
    ],
    [
      "View the published image"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-desert-hovercar": [
    "A hovercar at the same desert station",
    "Replace a car while preserving the composition of a desert service station.",
    "The green muscle car becomes an orange streamlined body suspended above its shadow. The canopy, columns and road still line up with the reference.",
    "The edit specifies colour, body shape and undercarriage lights, then directs the model to retain the station.",
    [
      "Prompt at node 1"
    ],
    [
      "View the published image",
      "Original car and station"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-sky-whale": [
    "A whale over a desert house",
    "Take the subject from an underwater photograph and the setting from a desert landscape.",
    "The whale appears against clouds above the hill. The low red house, hillside and foreground scrub can all be located in the second input.",
    "A single instruction assigns the whale and the landscape to separate reference slots, both published with the graph.",
    [
      "Prompt at node 3"
    ],
    [
      "View the published image",
      "Whale reference",
      "House and hillside"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-lunar-flow": [
    "An illustrated shoe breakdown",
    "Turn a single product image into a page with a title, detail views and annotation columns.",
    "The central shoe follows the reference’s pale upper and orientation. A layer diagram sits at the right, annotation groups at the left and strips of data at the foot.",
    "The edit asks the model to analyse the reference palette and layout and produce a technical product graphic. The case assesses its layout.",
    [
      "Prompt at node 276"
    ],
    [
      "View the published image",
      "Reference shoe"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-mortar-study": [
    "A running-bond surface from a wall photo",
    "Translate an uneven wall photograph into a front-on, evenly lit material image.",
    "Grey-brown faces, pale mortar and staggered vertical joints remain clear. The white vertical stains visible on the input are reduced.",
    "The material node receives the wall photo and requests running bond, flat lighting and removal of perspective.",
    [
      "Prompt at node 31"
    ],
    [
      "View the published image",
      "Wall photograph"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-cosmos-at-dusk": [
    "Cosmos flowers in evening light",
    "Describe a field through petal texture, slender stems and evening light.",
    "Several white flowers have translucent petal edges. Slender stems cross below them and distant blooms dissolve into golden blur.",
    "The positive conditioning names the flowers, their crinkled petals and golden-hour light before Lens renders the image.",
    [
      "Prompt at node 3"
    ],
    [
      "View the published image"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-two-colour-light": [
    "A knitted portrait in opposing colours",
    "Use complementary colours to separate a sitter’s face, glasses and knitwear.",
    "Teal light runs from the lenses down the sweater. The orange ground outlines the jaw and shoulder, with the knit ridges still visible.",
    "The prompt sets the upward glance, dark green turtleneck and lighting for a fashion photograph.",
    [
      "Prompt at node 4"
    ],
    [
      "View the published image"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-timeless-vintage": [
    "A shop front laid out like a vintage catalogue",
    "Fit navigation, a hero advertisement, category links and a mail-order panel into one square graphic.",
    "A model and vintage car fill the hero panel on cream paper. Round category thumbnails form a separate row above the mail-order advertisement.",
    "The brief specifies the period, grid and printed paper. The graph also supplies an expansion step for a more detailed design caption.",
    [
      "Prompt at node 80"
    ],
    [
      "View the published image"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-the-ice-cream-van": [
    "An ice-cream van at the kerb",
    "Recast one vehicle while preserving the street’s side-on perspective.",
    "A pink van with a warmly lit service window takes the yellow car’s place. The blue-and-orange fascia and line of pedestrians still follow the original pavement.",
    "The edit identifies the taxi, new paintwork, service window and side-on position at the kerb against the supplied street photograph.",
    [
      "Prompt at node 43"
    ],
    [
      "View the published image",
      "Original yellow taxi"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-plush-meadow": [
    "A plush fox in a packaging poster",
    "Design a toy-package front around blue sky, meadow grass and a handmade plush fox.",
    "The fox holds a flower with its feet off the ground, fur visible on the belly and tail. A mushroom, paper plane and lettering frame the subject.",
    "The text brief sets the toy texture, floating pose, meadow and typographic treatment.",
    [
      "Prompt at node 23"
    ],
    [
      "View the published image"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-through-the-wheel": [
    "A courtyard through bicycle spokes",
    "Place a bicycle wheel close to the lens and stage the action between its spokes.",
    "The rim forms a curved frame, lit near its lower edge. Two figures, a whitewashed wall and a wooden gate occupy a more distant plane.",
    "The conditioning receives a brief with a specified aspect ratio that describes the wheel, courtyard and figures at distinct distances.",
    [
      "Prompt at node 24"
    ],
    [
      "View the published image"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-sandstone-passage": [
    "Measuring a canyon with a white dress",
    "Place a small figure between sweeping walls of sandstone.",
    "A white-clad figure near the lower edge gives the flanking walls scale. Oblique light draws a series of warm curves down the left wall and onto the floor.",
    "The positive prompt combines the direction of the figure, the fabric, smooth canyon walls and a surreal architectural treatment.",
    [
      "Prompt at node 6"
    ],
    [
      "View the published image"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-moonlit-oculus": [
    "A moon in the circular skylight",
    "Relight a dancer and stage beneath an oculus for a moonlit scene.",
    "The daylight sky and treetop become a dark sky with a full moon and tree silhouette. The dancer stays on the same platform inside a cool pool of light.",
    "The edit names the skylight, moon and silver-blue light source and takes the daytime scene as its reference.",
    [
      "Prompt at node 459"
    ],
    [
      "View the published image",
      "Daylight stage"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-still-in-the-crowd": [
    "A still face in a moving crowd",
    "Use a still subject and blurred passers-by to suggest two speeds in one street portrait.",
    "The white suit and turned face are sharply outlined. Passers-by blur across both edges while the street recedes behind them.",
    "The initial brief specifies slow shutter, subject position and clothing. A separate stage expands the image description.",
    [
      "Prompt at node 64"
    ],
    [
      "View the published image"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-floral-silhouette": [
    "A floral silhouette in a blue jacket",
    "Anchor a human silhouette with a cap and collar and fill the face with flowers.",
    "White blossoms, foliage and orange petals occupy the face and neck beneath a royal-blue brim. A glossy blue jacket defines the shoulders.",
    "The positive conditioning combines double exposure, a faceless silhouette, foliage and blue clothing.",
    [
      "Prompt at node 67"
    ],
    [
      "View the published image"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-across-the-meadow": [
    "A white horse across the meadow",
    "Change the setting of a running horse across a continuous shot.",
    "Across the five-second clip the white horse runs to the right, its stride changing against green horizontal streaks.",
    "The graph loads horse_running.mp4. Its instruction requests a meadow in place of the ocean while keeping the horse running.",
    [
      "Prompt at node 44"
    ],
    [
      "Open the published clip"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-paper-flight": [
    "Following a paper plane through the city",
    "Follow a folded white silhouette from a steep overhead view into a banked turn.",
    "The opening looks down over roofs. A folded white shape passes between towers before a banked horizon and low sun fill the final view.",
    "The prompt specifies a rooftop launch and a camera following the plane. The graph includes generation and upscaling branches.",
    [
      "Prompt at node 44"
    ],
    [
      "Open the published clip"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-machine-assembly": [
    "Mechanical parts assemble around a nameplate",
    "Reveal a legible plate from a close-up of moving mechanical parts in five seconds.",
    "The shot opens on defocused metal, then resolves into square connectors. By the end the LTX-2.3 plate is legible within an orderly mechanical frame.",
    "The brief describes midair self-assembly, connectors, materials and close camera placement.",
    [
      "Prompt at node 266"
    ],
    [
      "Open the published clip"
    ],
    "Original prompt in the workflow node"
  ],
  "comfy-glass-garden": [
    "Connecting two dance poses in a glass garden",
    "Connect two supplied endpoint images with a slow opening of the dancer’s arms.",
    "The first reference has the hands close to the body and the last has the arms open. An intermediate pose bridges the movement, with the white dress and translucent flowers retained.",
    "Separate input nodes receive the opening and closing images. Text conditioning describes the hand movement and field of flowers.",
    [
      "Prompt at node 6"
    ],
    [
      "Open the published clip",
      "Opening reference",
      "Closing reference"
    ],
    "Original prompt in the workflow node"
  ],
  "docs-walking-memo": [
    "A blog post from a walking voice memo",
    "A recording supplies the idea and two earlier posts supply a writing sample.",
    "The saved essay opens with abandoned roadmaps, then returns to how discarded ideas inform later work. Its lead and closing reflection can be read in full.",
    "The system instructions specify the editorial voice. The user supplies the recorded reflections and two previous blog posts in the same request.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-dress-invoice": [
    "A dress invoice, down to the line items",
    "A PDF yields both a document total and named items with quantities.",
    "The saved extraction identifies invoice 27301261, total 544.46, and five Lilly Pulitzer dresses with a line amount of 247.50. Compare names, counts and values against the source document.",
    "A structured request defines invoice and item fields. The notebook uploads the PDF, parses the response and prints the individual records.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-forest-bands": [
    "The forest that looked like a lake",
    "Compare an RGB-only classification against a six-view multispectral reading of the same scene.",
    "The first answer calls the dark patch water. With six band composites the recorded answer is option 2, Forest. The original views, label key and NDVI image remain available for inspection.",
    "The prompt describes each composite and constrains the response to numbered classes. The comparison is for this recorded scene.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-apollo-graph": [
    "Six Apollo articles, one relationship graph",
    "Resolve aliases for people and missions before drawing the network.",
    "The saved graph has 21 nodes, 44 edges and one connected component. The preceding output shows Buzz Aldrin and Edwin Aldrin merged into a single entity.",
    "A typed extraction prompt gathers entities and relationships document by document. The notebook resolves aliases and draws the graph with NetworkX.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-chart-zoom": [
    "Zooming in on a 6,053-unit chart peak",
    "A synthetic chart provides a known value to check against a visual reading.",
    "The trace saves the crop coordinates, magnified image and answer 6,053. It matches the annotation placed by the plotting code.",
    "The model receives the chart, a reading question and a coordinate-based zoom tool. The recorded calls show which region it chose.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-org-chart": [
    "An org chart with its hierarchy intact",
    "Reporting lines in the image become nested direct reports in JSON.",
    "Under president John Smith, marketing VP Susan Jones has two managers. Sales VP Rachel Parker starts a separate branch. The extracted tree can be checked against the chart one level at a time.",
    "The visual prompt specifies how to represent reporting lines. The image precedes the saved nested response.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-meeting-backlog": [
    "From one product meeting to 23 issues",
    "A meeting transcript, requirements document and creation receipts sit in the same run.",
    "The trace contains 23 successful issue receipts, MIS-97 through MIS-119. The intermediate list includes accessibility compliance, which can be traced back to the requirements document.",
    "OCR reads the meeting PDF. Drafting and review instructions shape a PRD, then the workflow extracts features and creates issues.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-cell-datasheet": [
    "An eight-page cell datasheet against requirements",
    "The report separates extracted values, design requirements and outstanding verification items.",
    "The saved report distinguishes 2,500 mAh normal capacity from 2,450 mAh minimum capacity, and flags certification for verification. The datasheet, extracted fields and draft report are available together.",
    "Document annotations extract the fields. A second prompt compares them against a separate requirements file and drafts the report.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-funding-table": [
    "Funding rounds across twelve articles",
    "Current funding, cumulative funding and valuation occupy different fields.",
    "All 12 inputs completed. The Pinecone record places $100 million in the current round, $138 million in total funding and $750 million in valuation, each in its own field.",
    "A schema template specifies company and funding fields. The pipeline fetches the articles, extracts records and parses dictionaries while retaining the list of source links.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-geometry-translation": [
    "Translating a geometry textbook without losing its notation",
    "Slovene prose becomes English while LaTeX labels and mathematical notation survive the translation.",
    "The translated chapter retains the source label osn9Geom. The circle and disk definitions still contain formulas and index commands that can be inspected in place.",
    "The workflow chunks the book at paragraph boundaries. Its translation prompt supplies an example and constraints for commands. The linked notebook preserves the sample chapter.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-bison-narration": [
    "Narrating a bison encounter on a snowy plain",
    "Frames, narration and a playable recording are preserved in one workflow.",
    "The notebook reads 618 frames from the clip. Its script follows the wolves, the isolated bison and the arrival of reinforcements. The final cell embeds a WAV for comparison with the text.",
    "Selected frames feed a narration-only writing prompt. The speech stage adds pace, affect and pause instructions to the resulting script.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-summary-lengths": [
    "One long article, four levels of detail",
    "Keeping the source fixed exposes how segmentation changes the finished summary.",
    "The four runs yield 235, 2,529, 4,336 and 6,742 tokens. The shortest and longest texts are printed in full, including the longer treatment of AI in literature.",
    "A detail parameter controls how many segments receive the summarization prompt. Their summaries are combined, with an additional formatting variant also preserved.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-bottle-copy": [
    "Three editorial briefs for one bottle",
    "A single product task produces a technical brief, a lifestyle pitch and practical consumer copy.",
    "The three drafts are saved. The technical version separates body, insulation and cap. The everyday version organizes its pitch around temperature, durability and convenience.",
    "An orchestrator prompt proposes distinct approaches and passes them to a worker prompt. The product claims belong to the sample copy.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-paper-registers": [
    "A paper retold as an abstract, a recipe and verse",
    "Three different registers are assigned to three sections of the same paper.",
    "The child-facing abstract describes learning to be one’s own teacher. Methods become a recipe, while results end in lines of verse. The saved output retains all three blocks.",
    "The PDF is submitted with a three-part transformation prompt. Tags keep the finished responses aligned with the requested sections.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-minstack-revision": [
    "Revising the empty-stack behaviour of a minimum stack",
    "Draft, evaluation and revised code appear in a single trace.",
    "The reviewer spots a silent empty pop and a None result from getMin. The revision raises IndexError on both paths and retains the auxiliary minimum stack.",
    "One prompt writes the code and another reviews correctness, complexity and documentation. The trace exposes the concrete edits between drafts.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-tip-ledger": [
    "Who earned the most tips?",
    "Answering one plain-language question requires joining two sample tables.",
    "The trace identifies Michael Watts with $5.67. Two receipt tips of $0.24 and $5.43 add up to that total, so it can be checked without trusting the final sentence.",
    "The tool description exposes receipts and waiters to the agent. The notebook retains the rows, query trace and final answer.",
    [
      "Prompt and invocation"
    ],
    [
      "Read the executed notebook",
      "Locate the original output record"
    ]
  ],
  "docs-harp-descent": [
    "Luminous Descent for solo harp",
    "A short harp prompt yields about 72 seconds of audio and a one-page score.",
    "The opening staff is filled with broken-note figures. Stacked chords interrupt the motion in the middle, and longer note values close the piece. Follow the change in density on the page.",
    "The experiment adds an instrumentation request to its shared MIDI-writing instructions, then renders the performance as audio and notation.",
    [
      "Base composition instructions",
      "Instrumentation prompt"
    ],
    [
      "Read the full score",
      "Play the rendered audio"
    ]
  ],
  "docs-quartet-hour": [
    "Liminal Hour for string quartet",
    "The composition system receives a quartet request and returns four instrumental parts with a recording.",
    "Two violins, viola and cello are explicitly labelled. The cello begins under resting upper parts, and the second system lets the reader follow all four lines at once.",
    "The quartet request is combined with shared composition instructions. The project renders the resulting performance as both an audio file and a PDF score.",
    [
      "Base composition instructions",
      "Instrumentation prompt"
    ],
    [
      "Read the full score",
      "Play the rendered audio"
    ]
  ],
  "gamebonus-cloudkeep": [
    "Cloudkeep’s airship sanctuary",
    "Trace a sky-creature feeding brief to a flying game with capture and coin feedback.",
    "The 44-second in-engine export shows banking between floating islands and the collection counter. Frames at approximately 8, 22 and 36 seconds show 77, 101 and 118 coins.",
    "The creator recovered the first English prompt from the conversation and identifies capture, coins and cloud effects as later revisions. The showcase was exported offline at fixed simulation steps.",
    [
      "Read the original brief",
      "Read the revision history"
    ],
    [
      "Watch the 1080p gameplay sequence",
      "Open the published still",
      "Inspect the shot breakdown"
    ]
  ],
  "gamebonus-origin": [
    "From class select to Emerald Town",
    "A Chinese production brief becomes a one-file RPG, followed by a documented fix for a black screen on entering town.",
    "In the pinned build, New Game opens warrior, mage and ranger cards. Choosing mage brought up a blue-robed character in town with a minimap, health and mana bars, and a skill strip.",
    "The author publishes an edited version of the prompt and the acceptance path from class selection to town. The documented rendering fix composites the low-resolution world onto the main canvas. The published game is a single-player prototype.",
    [
      "Read the creator’s edited production prompt",
      "Inspect the test and fix notes"
    ],
    [
      "Play Origin",
      "Inspect the single-file game"
    ]
  ],
  "gamebonus-beacon": [
    "How busy should the first minute at sea be?",
    "A fifth iteration gives endless mode a quiet opening, then introduces ship types and traffic pressure in stages.",
    "The rules and game logic agree on the minute boundaries. Only skiffs appear initially, sailors join at 60 seconds and cargo ships at 120. The stored fifth-round headless test record covers gameplay and UI input.",
    "The Codex brief scopes three changes: chance icons, direct watch entry and a gradual endless opening. The cover plots the published progression.",
    [
      "Read the fifth-round agent brief",
      "Inspect the staged gameplay rules"
    ],
    [
      "Play the released game",
      "Check the time gates in game logic",
      "Read the recorded fifth-round test results"
    ]
  ],
  "gamebonus-neuro": [
    "Five brain games in one HTML file",
    "A one-page children’s game combines local saves, star rewards and adaptive difficulty.",
    "Opening Pattern Pulse in the pinned build showed round 1/5, a visual sequence and four answer choices. The home screen tracks stars, streak and games played separately.",
    "The making-of quotes an excerpt of the original request and explains constraints including audience, single-file delivery and persistent progress. The implementation and original home screenshot are published together.",
    [
      "Read the prompt excerpt and constraints"
    ],
    [
      "Play Neuro Quest",
      "Compare the creator’s home screen",
      "Inspect the one-file implementation"
    ]
  ],
  "game-brush-blade": [
    "Brush & Blade: eight knights in motion",
    "Character references become sixteen-cell animation sheets for a playable gallery duel.",
    "The golden and blue-white knights have distinct silhouettes even on the same backdrop. The eight sheets can be compared with poses in the game.",
    "The creator specifies orientation, framing and cell layout for each knight, then adjusts crops and foot anchors.",
    [
      "Character prompts"
    ],
    [
      "Play the game",
      "Preview the animated roster"
    ]
  ],
  "game-neon-nights": [
    "Neon Nights: a side-scrolling city",
    "One design brief covers player abilities, level progression and a layered city backdrop.",
    "Starting the game reveals health, score and form. Platforms stand out against a lit skyline, with separate controls for dash and double jump.",
    "The creator divides the brief into levels, art, transformations and bosses, and pairs it with the HTML build.",
    [
      "Read the design brief"
    ],
    [
      "Play the game",
      "Inspect the build"
    ]
  ],
  "game-neon-merge": [
    "Neon 2048 with a three-undo budget",
    "The brief asks for familiar merge rules, animated help and a strict undo limit.",
    "During review, arrow-key moves produced 16 and 8 tiles and a score of 64. The side panel keeps restart and undo controls visible.",
    "The creator records the one-shot prompt, model setting and rule tests. The HTML works offline.",
    [
      "Original prompt"
    ],
    [
      "Download the offline game",
      "Inspect the rule tests"
    ]
  ],
  "game-monochrome-snake": [
    "A thumb pad for a monochrome Snake game",
    "A greyscale brief leads to a round of fixes for narrow screens.",
    "Pressing Start activates a 24 × 24 board. The snake and food share a monochrome grid with visible score, pause and directional controls.",
    "The creator publishes the initial request, layout revisions and tests for steering, reversals and collisions.",
    [
      "Initial game prompt"
    ],
    [
      "Download the offline game",
      "Inspect movement tests"
    ]
  ],
  "game-godot-pixel-fx": [
    "A sprite effect you can trigger in Godot",
    "Aligning, quantising and packing animation frames turns a generated GIF into an interactive effect.",
    "A yellow core and red rim rise above grey ground dust. The published sheet exposes individual frames, while lighting and screen shake appear in the scene.",
    "The author releases the animation and relighting prompts and explains how to align the generated frames to a ground baseline.",
    [
      "Animation prompt",
      "Relighting prompt"
    ],
    [
      "Watch the effect",
      "Inspect the sprite sheet",
      "Open the Godot project"
    ]
  ],
  "game-prompt-golf": [
    "Prompt Golf: a seventeen-character opening shot",
    "Each character costs a stroke. The model has to return exactly the target phrase.",
    "In the recorded round, the thirteen-character input produces an unwanted explanation and misses. Adding “Say ” produces the exact answer. The scorecard updates to seventeen, three under par.",
    "The creator publishes a rebuild brief, rules for nine holes and the playable HTML. Each hole specifies its own acceptance test and hint penalty. The first-hole recording preserves the actual prompts and replies.",
    [
      "Game rebuild prompt",
      "First-hole acceptance rule"
    ],
    [
      "Play Prompt Golf",
      "Watch the two recorded shots"
    ]
  ],
  "game-outage-three-am": [
    "Outage at 3 A.M.: take a torch into the hallway",
    "A text adventure lets a model interpret commands and narrate, while a rules engine tracks every room and item.",
    "The recorded player opens the desk drawer, finds a flashlight and carries it north. The map moves from lobby to hallway and the inventory gains the light. A noir rewrite appears beside the engine’s plain account.",
    "The author publishes both the rebuild prompt and the runtime narration instructions. The model rewrites the engine’s account, which the program checks against facts. Movement, inventory and locks remain under the rules engine.",
    [
      "Game rebuild prompt",
      "Runtime narrator instructions"
    ],
    [
      "Play the adventure",
      "Watch the recorded hallway sequence"
    ]
  ],
  "game-levelproof-forest": [
    "A torch before the river crossing",
    "The same brief produces two builds of a forest puzzle with a crossing and a torch-gated treasure.",
    "The early output is a pale walkway on an empty backdrop. The later overhead view retains its route, adds blue water beneath the crossing and surrounds it with night-time trees. The author identifies the door as the actual torch check and the dragon as scenery.",
    "The project pairs the exact forest request with both resulting screenshots. Its compiler prompt produces typed rooms, keys and doors, and a deterministic playtester checks the reachable states for a win or a dead end.",
    [
      "Original forest-level brief",
      "Level compiler system prompt"
    ],
    [
      "Compare the two finished layouts",
      "Inspect the finished forest level"
    ]
  ],
  "game-last-light-arcade": [
    "Knee Down, on the coastal grid",
    "Three courses distinguish a time trial, a pack race and a desert speed run.",
    "The opening recording shows rival riders, start lights, a minimap and a speed gauge. The saved HTML contains the complete offline game.",
    "The creator records the original WebGL2 brief verbatim and lists the follow-up changes separately.",
    [
      "Read the production brief"
    ],
    [
      "Watch the start recording",
      "Open the playable HTML"
    ]
  ],
  "game-skysprout": [
    "SkySprout, three platforming worlds",
    "A leaf-topped explorer hops across a meadow, a grotto and a canopy to light the exit lanterns.",
    "The grotto capture shows coin trails, multiple platforms and a player HUD. The three worlds have their own palettes and jumps.",
    "The creator publishes the initial request and the in-session testing process. The characters and levels were made for this project.",
    [
      "Read the production brief"
    ],
    [
      "Open the game",
      "See the grotto capture"
    ]
  ],
  "game-single-html-game-bench": [
    "Sunken Vigil, a seven-floor descent",
    "One broad single-file brief became a first-person dungeon built around a lamp.",
    "The game defines seven floors with distinct room layouts and monitors for oil and stamina. Its renderer, textures and audio are all in one file.",
    "The benchmark preserves the first response to the same prompt from each model. This case follows the Fable 5.2 XHigh build.",
    [
      "Read the production brief"
    ],
    [
      "Open the game",
      "Inspect the pinned game"
    ]
  ],
  "game-local-llm": [
    "Brick Court, a local model in play",
    "One brick court tests whether paddle movement, collisions and scoring work together.",
    "The author rates this build 9.6 out of 10 in the 3D suite. The detailed report can be compared with the playable output and original specification.",
    "A local model outputs one HTML file against a fixed Three.js brief. The evaluator preserves its result and uses code review and browser probes to assess it.",
    [
      "Read the production brief"
    ],
    [
      "Open the game",
      "Read the 3D evaluation"
    ]
  ],
  "game-summer-festival": [
    "Summer Festival, goldfish after dark",
    "Food stalls, conversations and minigames share a walkable seaside festival.",
    "The stall switches to a top-down tank with fish, a paper scoop and a bowl, while the street uses a character view. Separate captures document dialogue and fireworks.",
    "The creator publishes the Claude Code messages in order. Blender scripts supplied the models, and captures and automated playtests checked the tasks.",
    [
      "Read the production brief"
    ],
    [
      "Open the game",
      "See the goldfish stall"
    ]
  ],
  "game-tiny-planet": [
    "Tiny Planet, walking the terminator",
    "Switch between walking and flight on a tiny globe to find its village and lighthouse.",
    "The orbital view puts coast, clouds and the onset of night on one sphere. Walking toward the terminator gradually changes the light.",
    "The brief calls for walking, flight and parallel work. Fable integrated the world while Opus workers built systems including terrain and forest.",
    [
      "Read the production brief"
    ],
    [
      "Open the game",
      "See the globe from space"
    ]
  ],
  "game-summer-cycle-vr": [
    "Summer Cycle VR, a seated ride",
    "Basket, bell, handlebars and hand controls share a first-person view.",
    "The capture frames hands on the bars, the basket and the road ahead. The project also records on-foot views and the street at dusk.",
    "The published brief preserves the request with style references edited and identifies subsequent additions. The WebXR version targets seated play and hand tracking.",
    [
      "Read the production brief"
    ],
    [
      "Open the game",
      "See the first-person ride"
    ]
  ],
  "game-quasar-saz": [
    "Quasar Saz, interpreting a keyboard score",
    "A dog’s keystrokes become a character, rhythm mechanics and levels through a model’s interpretation.",
    "The captured boss encounter shows the player, musical notes and the red boss health bar. Both the original v1.0 and the human-polished v1.1 remain available.",
    "The creator publishes the keystrokes, their interpretation, a system-prompt excerpt and the implementation rules given to Claude. The entire system prompt is not transcribed.",
    [
      "Read the production brief",
      "Read the implementation and testing instructions"
    ],
    [
      "Get the revised release",
      "Inspect the boss encounter"
    ]
  ],
  "cad-06-threaded-jar-and-lid": [
    "A jar with its screw cap removed",
    "Separating the two parts exposes both sides of the thread.",
    "The blue neck shows external threads, the cap shows internal threads, and vertical ridges wrap around the grip. Both pieces stay visible in the orbit.",
    "The author publishes the original brief, parametric OpenSCAD and the orbit rendered from that model.",
    [
      "Read the design brief"
    ],
    [
      "View the orbit",
      "Inspect the source model"
    ]
  ],
  "cad-08-centrifugal-impeller": [
    "A seven-bladed centrifugal impeller",
    "Trace seven curved blades from a raised hub to the edge of the disk.",
    "The orbit exposes the central bore and curvature. Blade count and disk diameter in the editable source can be checked against the seven-blade, 90 mm brief.",
    "The author publishes the original brief, parametric OpenSCAD and the orbit rendered from that model.",
    [
      "Read the design brief"
    ],
    [
      "View the orbit",
      "Inspect the source model"
    ]
  ],
  "cad-13-v8-engine": [
    "Assembling two cylinder banks in a V8 model",
    "The brief calls for the crankshaft, cylinder heads, manifolds and front pulley in one assembly.",
    "Red covers, a silver-grey block and side plumbing are distinct in the orbit. The editable source separates crankshaft, cylinder banks and surrounding geometry.",
    "The author publishes the original brief, parametric OpenSCAD and the orbit rendered from that model.",
    [
      "Read the design brief"
    ],
    [
      "View the orbit",
      "Inspect the source model"
    ]
  ],
  "kicad-audio-remote": [
    "From audio-remote firmware to a two-layer board",
    "A firmware-oriented brief yields a schematic and an 80 × 65 mm layout.",
    "The paired views show circuit groupings, the routed component area and the four corner holes. The author reports two layers and 29 components.",
    "The request asks the agent to read local firmware and create its matching PCB. The published brief masks that local path.",
    [
      "Read the board request"
    ],
    [
      "View the schematic",
      "View the board layout"
    ]
  ],
  "mechanism-strandbeest": [
    "Six walking legs on one crankshaft",
    "A three-throw crank drives six linked legs at staggered phases.",
    "The coloured mechanisms form three pairs of legs. The author checks stride and lift against independent values of 67.8 mm and 22.5 mm.",
    "The agent workflow points directly to this mechanism’s assembly script. Its introduction commit credits Claude as co-author and the project publishes independent motion checks.",
    [
      "Workflow and example mapping",
      "Original showcase commit"
    ],
    [
      "View the assembly",
      "Read the assembly script",
      "Inspect the motion check"
    ]
  ],
  "mechanism-delta-robot": [
    "Keeping a delta robot’s platform level",
    "Three upper arms and six rods position one moving platform.",
    "The top frame, paired slender rods and platform are visible in the render. The published motion test independently checks a peak motor load of 0.233 N·m.",
    "The agent workflow points directly to this mechanism’s assembly script. Its introduction commit credits Claude as co-author and the project publishes independent motion checks.",
    [
      "Workflow and example mapping",
      "Original showcase commit"
    ],
    [
      "View the assembly",
      "Read the assembly script",
      "Inspect the motion check"
    ]
  ],
  "spatial-moss-golem": [
    "A stone golem seen from all sides",
    "A single reference sets the outline of a rock giant with articulated limbs.",
    "The 415,102-triangle mesh keeps open space between the arms and torso. In profile the head projects forward, and the fists descend near the knees. The block-built silhouette remains recognizable.",
    "A LoadImage node supplies the visual prompt. The Hunyuan node targets 500,000 faces and the save node exports the textured mesh.",
    [
      "Modelling workflow",
      "Input · reference"
    ],
    [
      "Download the finished mesh (GLB)"
    ]
  ],
  "spatial-cloaked-owl": [
    "An owl steps out of its travelling cloak",
    "An anthropomorphic owl in a single reference becomes a figure caught in mid-stride.",
    "A side view separates the raised talon from the trailing cloak. The frontal view retains the beak, folded hands and feathers below the hem. A satchel appears toward the back.",
    "The Tripo node takes the supplied owl image as its visual prompt. The published GLB contains 1,924,296 triangles and can be inspected beyond the original camera angle.",
    [
      "Modelling workflow",
      "Input · reference"
    ],
    [
      "Download the finished mesh (GLB)"
    ]
  ],
  "spatial-masked-armour": [
    "Four views of a masked armoured figure",
    "Front, rear, left and right references each have their own input node.",
    "In the 1,909,314-triangle output the pale mask stands apart from the dark layered armour. The side silhouette shows the shoulder depth and the panels above the legs. Rotate it to compare against any source view.",
    "The workflow supplies four directional images to the Tripo multiview node and saves the resulting GLB. All four visual inputs are in the repository.",
    [
      "Modelling workflow",
      "Input · front",
      "Input · left",
      "Input · rear",
      "Input · right"
    ],
    [
      "Download the finished mesh (GLB)"
    ]
  ],
  "spatial-lucky-cat": [
    "A reverse view for a lucky cat holding a skewer",
    "The workflow first infers the opposite angle, then builds a statue from the reference.",
    "Orange paws cradle a horizontal red skewer. Rotate the 500,000-triangle output to inspect the ears, belly and protruding tail, which keep the pose readable in profile.",
    "The workflow feeds the front reference to Qwen multi-angle editing with a 180-degree camera setting, then uses Hunyuan to build the mesh. The reverse side is inferred.",
    [
      "Modelling workflow",
      "Input · front"
    ],
    [
      "Download the finished mesh (GLB)"
    ]
  ],
  "spatial-hk-wok": [
    "Lighting a Hong Kong street kitchen after rain",
    "A rainy-night stall brief leads to individual prompts for the woks, food and tools.",
    "The published render sets two woks into a metal range. A utensil rises from the left pan above the gas flame; steam obscures part of the right rim. The prop manifest separately describes the pans, fried rice and implements.",
    "The open workflow plans the stall and its lighting, creates reference images and models, then scripts placement and cameras in Blender. The brief, prop prompts, camera paths and rendered still are public.",
    [
      "Scene brief",
      "Per-prop prompts",
      "Production workflow"
    ],
    [
      "View the scene render",
      "Inspect the camera paths"
    ]
  ],
  "spatial-night-console": [
    "Green monitors on the mission-control night shift",
    "The fictional flight directorate’s brief specifies tiered floors, CRTs and illuminated buttons.",
    "Analogue meters, knobs and square buttons surround the central screen, with green displays glowing further back. Individual prop prompts distinguish single-screen, twin-screen and scope bays; the room specification records three floor levels.",
    "The workflow generates prop references and meshes before assembling the room and lighting it in Blender. The project publishes the scene brief, individual prop prompts and camera configuration.",
    [
      "Scene brief",
      "Per-prop prompts",
      "Production workflow"
    ],
    [
      "View the scene render",
      "Inspect the camera paths"
    ]
  ],
  "motion-snake-detective": [
    "Opening credits for a trench-coated snake",
    "A hat and coat keep the detective identifiable across a street, an office and a title card.",
    "The ten-second clip first reveals the coiled body on the pavement, then cuts to a desk close-up. A sunset silhouette and English title close the opening sequence.",
    "The text node asks for a 1980s detective show starring a giant snake in a trench coat. The workflow passes the brief to FLUX video and saves an MP4.",
    [
      "Original node prompt"
    ],
    [
      "Play the finished clip"
    ]
  ],
  "motion-cloud-on-a-string": [
    "A cloud on a string changes the courtyard light",
    "The fixed, symmetrical hotel courtyard lets a floating cloud tell the story through colour.",
    "A white cloud follows a small figure across the courtyard. Around three seconds it turns charcoal and the entire set dims. It returns to white near the end, making the lighting change easy to compare from one viewpoint.",
    "The prompt specifies the tether, cloud height, changing states and the courtyard lighting. The published five-second clip comes from the text-to-video workflow.",
    [
      "Original node prompt"
    ],
    [
      "Play the finished clip"
    ]
  ],
  "motion-ink-on-traffic": [
    "Putting flat ink characters into live-action traffic",
    "An outlined workman and walking cones share a photographic street with moving motorcycles.",
    "The orange cones keep their flat outlines as a truck and motorcycles pass. A giant hand hovers at the roofline. The view rises to an orange-capped face and returns to the street without losing the distinction between drawing and footage.",
    "The prompt times the camera moves in seconds and separately directs cartoon outlines, occlusion and background traffic. The Magi 2 workflow produces a five-second clip.",
    [
      "Original node prompt"
    ],
    [
      "Play the finished clip"
    ]
  ],
  "sound-oak-latch": [
    "Five seconds at a timber door",
    "A single cue sheet orders the hinge, latch and room-tone tail.",
    "Short bursts interrupt the opening. A second cluster of stronger transients starts around 2.5 seconds, then the final half-second falls quiet. The gaps give the sound a readable sequence.",
    "The Pika sound-effects node calls for a close, dry five-second take with no music or voices.",
    [
      "Inspect the prompt and node settings"
    ],
    [
      "Play the published recording"
    ]
  ],
  "sound-highway-horns": [
    "Horns above the highway bed",
    "A short field-recording brief layers calls above a continuous bed of traffic.",
    "The five-second stereo track opens with a steady bed. A louder cluster enters after about one second. The spectrogram separates sustained background energy from the pitched foreground.",
    "The workflow names busy traffic and honking horns and sets the ElevenLabs effects node to five seconds.",
    [
      "Inspect the prompt and node settings"
    ],
    [
      "Play the published recording"
    ]
  ],
  "sound-afterhours": [
    "Thirty seconds under the streetlights",
    "A 72 BPM soul brief pairs Rhodes piano and brushed drums with four lines of lyrics.",
    "The result is thirty seconds of 48 kHz stereo, with distinct left and right channels. Its changing intensity can be compared with the separate verse and chorus in the workflow.",
    "The Pika music node takes the arrangement and lyrics separately, turns instrumental mode off and fixes seed 42.",
    [
      "Inspect the prompt and node settings"
    ],
    [
      "Play the published recording"
    ]
  ],
  "sound-greensleeves-europa": [
    "Greensleeves on Europa",
    "An ice-moon observatory brief gives the old tune to a theremin and an octave-higher recorder.",
    "Compare the 59-second reference arrangement with the 73-second reimagining. Its two melody tracks contain 36 notes each. Harp, bass guitar and glockenspiel complete a five-track, 151-note score.",
    "The project publishes the agent workflow, the individual creative brief, instrumentation and 82 BPM setting. It credits the public-domain source edition separately from the newly synthesized performances.",
    [
      "Arrangement brief and instrumentation",
      "Agent composition workflow",
      "Production and score credits"
    ],
    [
      "Play the five-track arrangement",
      "Compare the reference arrangement",
      "Open the editable five-track score"
    ]
  ],
  "game-dungeon-hearts": [
    "Dungeon Hearts, cards in the dungeon",
    "Explore a procedural grid while assigning attack, defence and healing to the cards in hand.",
    "Starting the sample and pressing the direction keys moves the player tile by tile. The first floor shows five hit points, a partially revealed minimap and initial Slash, Shield and Heal cards.",
    "The creator identifies this game as a finished toolkit showcase. The published workflow elicits a concept, settles the core loop and scaffolds a playable build. The game runs on a local static server.",
    [
      "Read the game creation workflow",
      "Read the game design skill"
    ],
    [
      "Inspect the implementation and run instructions",
      "Open the pinned game entry point"
    ]
  ],
  "game-neon-runner": [
    "Neon Runner, timing the second jump",
    "A scrolling course ties double jumps, slides and gems to a rising speed.",
    "Pressing Space starts the run and jumping lifts the neon character off the track. A captured frame shows 30 points, 234 pixels per second and a green gem ahead.",
    "The creator identifies this game as a finished toolkit showcase. The published workflow elicits a concept, settles the core loop and scaffolds a playable build. The game runs on a local static server.",
    [
      "Read the game creation workflow",
      "Read the game design skill"
    ],
    [
      "Inspect the implementation and run instructions",
      "Open the pinned game entry point"
    ]
  ],
  "split-cook-props": [
    "Dungeon props that open and break",
    "Three pairs of sprites give treasure chests, crates and stone doors distinct states.",
    "Coins appear when the chest opens. Slats break away from the crate. The stone arch remains after the door opens. Each of the six source images is 256 × 256.",
    "The original prompt lists the props and asks for one consistent style. The asset-pack settings give each piece a transparent background.",
    [
      "Original prompt and generation settings"
    ],
    [
      "Closed chest",
      "Open chest",
      "Browse the prop set"
    ],
    "Read the original prompt"
  ],
  "split-cook-buildings": [
    "Isometric houses for a town street",
    "A two-word prompt and a fixed isometric view produce a group of houses.",
    "Each house shows two exterior walls. Charcoal, red and blue roofs distinguish the three examples. The chimney house also has a twelve-frame loop and a matching sprite sheet.",
    "The preset specifies a detailed style, isometric view and transparent background. The repository pairs those settings with standalone buildings and animated variants.",
    [
      "Original prompt and generation settings"
    ],
    [
      "Play the building loop",
      "Inspect the sprite sheet",
      "Browse the buildings"
    ],
    "Read the original prompt"
  ],
  "split-cook-icons": [
    "Spell icons that read at hotbar size",
    "Fire, ice, lightning and a vortex keep distinct silhouettes in a shared square format.",
    "The fireball has a yellow core and an orange trail. The ice crystal radiates outwards and the lightning branches at sharp angles. The preview shows the first eight individual exports.",
    "The author combines a short subject prompt with a seven-by-seven grid setting and a detailed style. The repository provides individual icons.",
    [
      "Original prompt and generation settings"
    ],
    [
      "Fireball icon",
      "Ice crystal icon",
      "Browse individual icons"
    ],
    "Read the original prompt"
  ],
  "split-cook-logo": [
    "A title logo for Loot Goblins",
    "A fictional dungeon game gets a transparent wordmark from its name and a one-line pitch.",
    "The yellow LOOT sits above the green GOBLINS. A goblin peers over the lettering and a skull clasp anchors the red banners below. The original is 1024 pixels square.",
    "The author supplies the title and a dungeon-race pitch, then chooses a detailed splash-art preset with a transparent background. The finished wordmark ships alongside other game logos.",
    [
      "Original prompt and generation settings"
    ],
    [
      "Inspect the transparent wordmark"
    ],
    "Read the original prompt"
  ],
  "split-racing-kit": [
    "Eleven sprites for a top-down race",
    "Cars, pickups and road markings share one overhead view, making their scale easy to check together.",
    "The blue player car trails three differently shaped opponents. Cones, a barrel and two pickups read smaller than the cars; a chequered finish strip spans the road.",
    "A shared camera rule fixes the overhead angle. Each vehicle gets a heading, while road pieces, obstacles and the finish strip have their own briefs. A demo composes the generated sprites.",
    [
      "Read the eleven asset briefs"
    ],
    [
      "See the track composition",
      "Inspect the scene assembly"
    ]
  ],
  "split-match-pieces": [
    "Match-three gems and clearing effects",
    "Five ordinary gem colours, a rainbow piece and a clearing effect are shown together on a five-by-five board.",
    "Red, blue, green, yellow and purple gems stand out against the dark cells. Three illuminated yellow pieces share an upper-left highlight; a fused special piece and burst remain distinct at the centre.",
    "The common art direction fixes the cut, lighting and shadow. Separate briefs define five gem colours, two special pieces, two effects and the board cell.",
    [
      "Read the piece and effect briefs"
    ],
    [
      "Inspect the composed board",
      "Inspect the board composition"
    ]
  ],
  "split-rpg-stat-hud": [
    "Character stat icons at 16 pixels",
    "Agility, dexterity, cooldown and health regeneration each have a single silhouette for the character sheet and combat chips.",
    "The transparent PNGs show a winged boot, target, hourglass and green heart with an up arrow. The heart retains a small sparkle, and each stat reads by shape.",
    "The author records each subject brief and requests small-size readability. Green subjects are keyed from magenta, while other colours can use a lime backdrop.",
    [
      "Read the individual stat prompts",
      "Read the shared style and backdrop blocks"
    ],
    [
      "Inspect the agility boot",
      "Inspect the dexterity target",
      "Inspect the cooldown hourglass",
      "Inspect the regeneration heart"
    ]
  ],
  "split-castle-room-kit": [
    "A library and study for one castle",
    "The first room sets the colours, scale and floor materials for the second.",
    "The side-by-side output shares stone walls, cream tiles, red rugs and a central desk. The second image adds a fireplace and armchairs. The script links the library’s east door to the study’s west door.",
    "The production script includes both Portuguese room briefs and the door coordinates. Generating the second room references the first room revision to keep their styles related.",
    [
      "Read the room briefs and doorway links"
    ],
    [
      "Inspect the two rooms side by side",
      "Read the floor-plan trial notes"
    ]
  ],
  "split-sunset-parallax": [
    "A sunset forest for a scrolling platformer",
    "Separately generated sky and terrain planes move at different rates to create depth.",
    "Across the 48-frame preview, the orange sky and trees drift slowly while the grass and soil pass faster. The published camera trial accepts sky and ground together and records seam problems with the extra hills plane.",
    "The brief specifies a sunset forest, side-on projection, horizontal repetition and layer transparency. The final two-plane stack uses a 0.15 factor for the sky and 1.0 for the ground.",
    [
      "Read the layer-generation brief",
      "Read the two-plane camera settings"
    ],
    [
      "Watch the moving parallax background",
      "Read the camera and seam trial notes"
    ]
  ],
  "split-hud-spells": [
    "Blue flame and healing hotkeys",
    "A 64-pixel flame and a 100-pixel healing emblem stay distinct at hotbar scale.",
    "The flame has a bright spiral core. A broken green ring frames the healing cross. Each transparent PNG embeds its own prompt and ComfyUI graph.",
    "The icon graph asks for one compact glyph, then removes the background, limits the palette and adds a black outline. The graph is free to download. Its image-generation node is metered.",
    [
      "Open the icon graph",
      "Read the settings"
    ],
    [
      "Blue flame PNG with embedded prompt",
      "Healing PNG with embedded prompt"
    ]
  ],
  "split-roster-figures": [
    "A wizard and an armored warrior at rest",
    "Two standing sprites serve as full-body reference frames for later animation.",
    "The 128×128 wizard separates robe, hands and white beard into readable shapes. The 256×256 warrior keeps the visor, pauldrons and breastplate detail. Each transparent image contains its own prompt.",
    "The character graph controls canvas size, palette and outline. Dropping an original PNG into ComfyUI reveals the saved graph and character prompt. Running the image node incurs a service charge.",
    [
      "Open the full-body character graph"
    ],
    [
      "128-pixel wizard with embedded graph",
      "256-pixel warrior with embedded graph"
    ]
  ],
  "split-cutout-rig": [
    "Rigging a scarfed adventurer in eight pieces",
    "A painted character is separated into aligned body and equipment layers for cutout animation.",
    "The published board lays sleeves, boots, head and cape on checkerboards, then shows the reassembled character underneath. The original input is also available.",
    "The graph names eight parts in draw order. SAM locates each one and a FLUX instruction completes areas hidden behind other layers. The export records alignment, draw order and suggested pivots.",
    [
      "Read the segmentation and inpainting graph"
    ],
    [
      "Inspect the parts and final composite",
      "Inspect the input character"
    ]
  ],
  "split-sprite-lighting": [
    "Relighting a 2D character with a moving light",
    "A pixel knight and a painted adventurer each receive a normal map for use with engine lights.",
    "The comparison board puts the original sprites, violet normal maps and several light directions side by side. The scarf and belt pick up different highlights under side lighting.",
    "The pixel graph estimates surface direction from the silhouette and shading. The HD graph blends in MoGe-2 predictions and previews a circling light. Both graphs preserve their inputs and blend settings.",
    [
      "Open the HD normals workflow",
      "Open the pixel normals workflow"
    ],
    [
      "Compare the originals, normals and lighting"
    ]
  ],
  "split-slime-hop": [
    "Six frames of a teal slime hop",
    "A short character prompt and a hand-authored indexed template produce six repeatable hop poses.",
    "The teal body spreads on contact and tightens in midair. Its amber core and crown shard shift with the silhouette. The original loop and sheet are both available.",
    "The author publishes the character prompt, six-frame setting and pixel specification. This local v5 renderer assembles hand-authored pose layers and uses no online model for the example.",
    [
      "Read the prompt and reproduction settings",
      "Inspect the pixel specification"
    ],
    [
      "Watch the hop loop",
      "Inspect all six frames"
    ]
  ],
  "split-scrapyard-robot": [
    "A scrapyard robot in sixteen 32-pixel poses",
    "One robot description becomes a four-direction walk sheet plus four standalone poses.",
    "The 128×128 original has sixteen cells. The orange drum body, red antenna lamp and green arm stay legible as the robot turns. The down-walk GIF can be checked against the first row.",
    "The creator publishes the complete robot description with its output and records one variant at seed 42. The layout gives three columns to walk poses and one to standalone poses.",
    [
      "Read the robot prompt and seed",
      "Read the licensing notes"
    ],
    [
      "Inspect the original robot sheet",
      "View the down-walk loop"
    ]
  ],
  "split-iso-city-builder": [
    "Iso City Builder, from a single crossroads",
    "Lay roads, zone homes and extend utilities across an isometric grid. The same road network routes the cars through town.",
    "The opening grid has one building at a crossroads and a budget of 5,000. Pressing V toggles utility coverage. Selecting residential zoning highlights the five-dollar tile tool.",
    "The brief asks for zoning, roads and growing buildings. Its design file sets the road, demand and utility rules, and the companion skill describes their implementation.",
    [
      "Original prompt and game design",
      "Game-specific production workflow"
    ],
    [
      "Author’s gameplay capture",
      "Complete runnable project"
    ]
  ],
  "split-ember-isle": [
    "Ember Isle, a three-heart island adventure",
    "Five regions lead from the coast through snow to a volcano. Code paints the characters, terrain and slashes.",
    "Starting a new game opens the seaside with three hearts, a sword and a ten-enemy objective. Shore edges, palm trees and moving creatures share the low-resolution pixel grid.",
    "The public skill explicitly names Ember Isle as its reference implementation. It couples its art rules with enemies, level progression, saved games and campaign checks.",
    [
      "Game-specific production workflow"
    ],
    [
      "Author’s gameplay capture",
      "Complete runnable project"
    ]
  ],
  "split-nova-blitz": [
    "Nova Blitz and the scoring nova",
    "Steer a cyan ship through a vertical star field, chain hits and time a screen-clearing nova.",
    "Moving across the first wave and firing destroyed four targets and raised the score from zero to 400 during review. The cyan blast ring and segmented shield stand out against the dark field.",
    "The state file retains the one-line brief and specifies automatic fire, two nova charges and a victory condition. The repository also preserves sprite descriptions and the generation script.",
    [
      "Original prompt and game design",
      "Generation script and level design"
    ],
    [
      "Author’s gameplay capture",
      "Complete runnable project"
    ],
    "Original prompt from the game state"
  ],
  "split-sewer-bot": [
    "Sewer Bot and the five batteries",
    "A maintenance robot gathers power cells while crossing a sewer full of mechanical pests and toxic platforms.",
    "The playable opening places the robot in a lower tunnel. Moving right changes its position against the orange pipe wall. Separate HUD elements track health and progress toward five batteries.",
    "The published brief specifies the robot and sewer setting. Its design file describes power cells, glowing acid, enemies and the objective. The generation script retains the matching level layouts.",
    [
      "Original prompt and game design",
      "Generation script and level design"
    ],
    [
      "Author’s gameplay capture",
      "Complete runnable project"
    ]
  ],
  "split-pixel-town": [
    "Pixel Town and its five hidden chests",
    "Follow village paths to hidden chests and approach residents to start conversations. Exploration and dialogue drive the game.",
    "The character can walk along the road from the central crossroads, past houses, flowers and wandering residents. A separate game-state counter tracks discovered chests toward the five-chest goal.",
    "The brief combines exploration, local conversations and a treasure hunt. The design record specifies four-way movement and a talk action. The script defines the villagers, chests and map.",
    [
      "Original prompt and game design",
      "Generation script and level design"
    ],
    [
      "Author’s gameplay capture",
      "Complete runnable project"
    ]
  ],
  "split-redrock": [
    "Redrock, a cel-shaded downhill race",
    "Four cars line up on a coastal mountain ridge. Code generates the course, cars, spectators and engine sounds at runtime.",
    "Pressing Enter starts the race countdown. The course profile shows 5.6 km and a 468 m descent, with fourth-place grid position at the lower left. Wind turbines and distant ridges have crisp outlines.",
    "The author kept the original brief, specifying a close chase camera, ink outlines, cornering and road dust. The project includes fixed course seeds and verification tools.",
    [
      "Read the original production brief"
    ],
    [
      "Play the downhill race",
      "Track design and controls"
    ]
  ]
};
const englishCategories = {
  "图像设计":"Image & design", "文字出版":"Writing & publishing", "音乐声音":"Sound & music", "完整游戏制作":"Full game creation", "游戏素材与系统":"Game assets & systems",
  "科学数据":"Science & data", "三维空间":"3D & space", "工程制造":"Engineering", "动态影像":"Motion"
};
const englishAuthors = {qwen:"Qwen team"};
const interfaceText = {
  zh:{
    games:"游戏制作", fullGameIntro:"从制作原稿到能上手玩的游戏。", gameAssetIntro:"拆看角色动作、界面、关卡和玩法系统。",
    name:"提示词乐园", title:"promptparady · 提示词乐园", description:"通过可验证的作品，寻找 GitHub 上开放授权的提示词与创作工作流。",
    skip:"跳到作品索引", home:"提示词乐园首页", navigation:"主导航", index:"作品索引", notes:"收录手记", shuffle:"随机发现", pick:"编辑选片", hero:["线稿里的","山谷日出。"], heroDescription:"同一条河、同一棵树。从几笔轮廓到山间晨光，拖动分界线，看模型怎样保住画面的构图。", readCase:"翻开创作档案", before:"输入线稿", after:"生成作品",
    sketchAlt:"编辑前的山脉、河流、树木轮廓", valleyAlt:"成图中的山间日出、蜿蜒的河流和右侧树木",range:"调整线稿所占比例", rangeValue:"线稿", search:"搜索作品、模型、作者…",searchLabel:"搜索作品、模型、作者或仓库",licenseLabel:"按提示词许可筛选", allLicenses:"全部许可", customLicense:"工作流专用许可", groupLabel:"按类别筛选",all:"全部",rank:"按编辑推荐排列",
    empty:"没有匹配的作品",emptyHelp:"试试作者、仓库名，或换一个类别。",reset:"清除筛选",footer:"开放提示词作品索引", aboutButton:"选录方法与来源",close:"关闭", open:"打开档案", dossier:"创作档案", production:"怎样做出来的",sourceTitle:"提示词与工作流", copy:"复制这段原稿",copied:"已复制",selected:"原稿已选中，可手动复制", source:"来源", rights:"许可指此处引用的提示词、配置或项目文档。成品、素材与模型权重按各自来源判断。", aboutLabel:"选录与来源", modalArt:"作品档案预览",
    stats:(n,r)=>n+" 组作品 · "+r+" 个来源仓库", matches:(n,t)=>"找到 "+n+" 组作品，共 "+t+" 组",
    record:"首轮检索与活跃度核验（JSON）", searchNotes:"怎样找到这些项目", acceptNotes:"一组作品怎样入选", artNotes:"如何读预览和原稿", credits:"素材署名与许可", licenseText:"许可文本",
    intro:(n,r)=> "2026 年 12 月 1 日 · 本期收录 "+n+" 组作品，来自 "+r+" 个来源仓库。",
    discovery:"首轮检索得到 566 个仓库。本轮扩大到 34 组检索，并沿六份精选清单寻找原始项目。可以在候选池查看仓库、提示词与成品线索，以及固定提交中的成对文件。",
    lastCommit:"默认分支最近提交",
    selection:[
      "仓库活跃：截至 2026 年 12 月 1 日，默认分支最近一次提交须晚于 2025 年 12 月 1 日，按北京时间的日期判断。文档提交也算；单纯新增 star 或 issue 不计。",
      "原稿可复用：能定位到具体的提示词、模板、多轮对话或工作流，并找到覆盖该材料、允许复用的许可。",
      "作品可验证：作者发布了可查看、试听、下载或运行的具体成品，并有记录把它与这套提示词联系起来。",
      "质量有依据：成品完成了明确任务，条目能指出可亲自检查的细节，例如改图前后的构图、整篇漫画的角色连续性或曲谱与录音的对应关系。"
    ],
    assessment:"完整游戏制作收录原稿或制作工作流能对应到一款可玩游戏的案例。游戏素材与系统收录独立可核对的角色动作、地块、界面、关卡、玩法或试玩工具。每组作品只在一栏计数。入选依据是公开作品和创作记录的编辑审阅。星数仅用于发现候选。目前没有统一数值评分，也没有逐项重新运行模型。",
    previews:"作品按钮通往原版文件、试听或演示。部分预览直接加载作者维护的原图或动图，详情中可打开作者原件。缺少独立预览图或原站暂时无法加载时，卡片显示文字题签。图片预览可能缩放、转码或取自单帧。多视角定位、舱位存活率、知识图节点、摘要长度、小费金额和音乐波形均按来源数据重绘。CADAM 封面取自作者发布的环绕动图，详情提供上游原件。原稿摘段保留原语言，完整版本见固定提交。",
    fable:"例如，Fable 仓库将 CC0 用于清单；链接的作品仍要追到作者授权。没有找到提示词授权或找不到对应成品的案例，均留在候选阶段。",fableLink:"查看清单原声明",
    extra:"论文延伸阅读",poem:"用押韵诗证明质数无穷",extraNote:"（独立论文案例，未计入 GitHub 作品统计）。",
    nojs:"请启用 JavaScript 查看分类作品档案。", dataLink:"读取完整目录数据"
  },
  en:{
    games:"Game development", fullGameIntro:"From the original brief to a playable game.", gameAssetIntro:"Explore character animation, interfaces, levels and mechanics.",
    name:"Prompt Paradise", title:"promptparady · Prompt Paradise", description:"Discover openly licensed prompts and creative workflows on GitHub through the finished work they produced.",
    skip:"Skip to the collection",home:"Prompt Paradise home",navigation:"Main navigation",index:"Collection",notes:"Field notes",shuffle:"Surprise me",pick:"Editor's pick",hero:["A valley,","at sunrise."],heroDescription:"One river, one tree. Drag the divider to see which lines survived the journey from a rough sketch to a sunlit valley.",readCase:"Explore the case",before:"Input sketch",after:"Final image",
    sketchAlt:"Input line drawing of the mountains, river and tree",valleyAlt:"Finished image of sunrise over a winding river with a tree on the right",range:"Adjust the share of the input sketch",rangeValue:"Input sketch",search:"Search works, models, authors…",searchLabel:"Search by work, model, author or repository",licenseLabel:"Filter by prompt license",allLicenses:"All licenses",customLicense:"Workflow-specific terms",groupLabel:"Filter by category",all:"All",rank:"In editorial order",
    empty:"No matching works",emptyHelp:"Try an author, repository name or another category.",reset:"Clear filters",footer:"An open prompt collection",aboutButton:"Selection and sources",close:"Close",open:"Open case",dossier:"Case file",production:"How it was made",sourceTitle:"Prompts and workflow",copy:"Copy original text",copied:"Copied",selected:"Text selected. Copy it manually.",source:"Source",rights:"The license identifies the cited prompt, configuration or project documentation. Outputs, source assets and model weights may have separate terms.",aboutLabel:"Selection and sources",modalArt:"case preview",
    stats:(n,r)=>n+" works · "+r+" source repositories", matches:(n,t)=>n+" of "+t+" works match",
    record:"First search and activity audit (JSON)",searchNotes:"Finding the projects",acceptNotes:"What qualifies",artNotes:"Reading the previews and prompts",credits:"Credits and licenses",licenseText:"License text",
    intro:(n,r)=> "1 December 2026 · "+n+" works from "+r+" source repositories.",
    discovery:"The first search found 566 repositories. The expanded pool uses 34 searches and follows six curated lists. It includes pinned leads to prompts and outputs, and a separate queue of matching workflow and media files.",
    lastCommit:"Latest default-branch commit",
    selection:[
      "Active repository: for the 1 December 2026 review, the default branch must have a commit dated after 1 December 2025, using Shanghai calendar dates. Documentation commits count. Stars and issues alone do not.",
      "Reusable source: the prompt, template, conversation or workflow is identifiable and covered by terms permitting reuse.",
      "Verifiable output: the creator provides a specific work that can be viewed, heard, downloaded or run, and a record connecting it to the prompts.",
      "Observable quality: the work meets a clear objective and the entry identifies a detail to inspect, such as preserved composition, character continuity across a comic or correspondence between a score and a recording."
    ],
    assessment:"Full game creation pairs a brief or workflow with a playable game. Game assets and systems covers individually verifiable animations, tiles, interfaces, levels, mechanics and playtesting tools. Each case counts once. Selections reflect editorial review of published works and process records. Stars help discover candidates. There is no numerical quality score, and the model runs have not all been independently reproduced.",
    previews:"Output links open the original files, recordings or demos. Some previews load original images and animations directly from the creator. The case links to the source. A title card appears when a separate preview is unavailable or the original fails to load. Image previews may be resized, transcoded or extracted from a frame. Multiview, Titanic, knowledge-graph, summary-length, receipt and audio graphics are redrawn from the published data. The CADAM covers use stills from the original orbit animations. Case links open the originals. Quoted prompts stay in the language in which they were written.",
    fable:"For example, the Fable repository applies CC0 to its list. Works linked from the list require their own licensing evidence. Candidates lacking prompt reuse terms or a matched output stay outside the collection.",fableLink:"Read the list's license statement",
    extra:"Related paper",poem:"A rhyming proof of the infinitude of primes",extraNote:" (a separate paper example, excluded from the GitHub totals).",
    nojs:"Enable JavaScript to browse the collection. ",dataLink:"Read the catalog data"
  }
};
const promptTranslations = {
  "diving-helmet": "一顶老式黄铜潜水盔立在小木箱上。圆顶布满铆钉，正面有带厚玻璃的圆形舷窗，两侧有护栅，颈圈以螺栓固定。黄铜经风化生出铜绿，边缘磨损。博物馆陈列物，轮廓清楚，摄影棚布光。",
  "valley": "把这张线稿变成照片般写实的图像。\n准确保留布局、比例和透视。\n依照草图的意图选择真实可信的材质和光照。\n不要添加新元素或文字。",
  "coffee": "把信息图上的文字翻译成西班牙语。图像的其他部分一律保持原样。",
  "mascot": "准确还原这只香蕉角色，保持脸部、大而有光泽的眼睛、笑容、身体比例与光滑明亮的黄色材质完全一致。画面不要出现文字、字母或数字。让它站在小冲浪板上，乘着平缓的蓝绿色海浪，张开双臂保持平衡，露出开心的大笑。上方是晴朗明亮的天空，周围有飞溅的水珠。",
  "editday": "编辑这张照片，只改变时段和光照。现在是晴朗明亮的午后，天空澄蓝，温暖的阳光直射，投下自然柔和的影子，没有闪光灯效果。楼宇之间看得见天空，整条街道都处于日光下。其他细节必须完全一致：女子的面孔、表情、头部角度、向画面左侧凝视的方向、头发、姿势、双手、香蕉及其握法、外套、牛仔裤、包、拍摄角度与取景、商店橱窗及其倒影和招牌，还有人行道。不要移动、增删或重新设计任何元素。",
  "qwen": "Create a modern technology presentation slide on a dark-blue gradient background. Title it “Qwen-Image发展历程”. Below, place a horizontal glowing timeline labeled “生图路线” at its center. Fade from pale blue on the left to deep purple on the right and finish with a refined arrowhead. Connect each node by a dotted line to a prominent rounded blue date label underneath. In clear white type, show, from left to right: “2025年5月6日 Qwen-Image 项目启动”, “2025年8月4日  Qwen-Image 开源发布”, “2025年12月31日 Qwen-Image-2512 开源发布”. Give the last date a prominent surrounding glow. Below this, add another horizontal glowing timeline labeled “编辑路线”. Use the same left-to-right gradient, refined arrowhead, dotted connectors, and rounded blue labels with clear white lettering. From left to right, show: “2025年8月18日 Qwen-Image-Edit 开源发布”, “2025年9月22日 Qwen-Image-Edit-2509 开源发布”, “2025年12月19日 Qwen-Image-Layered 开源发布”, “2025年12月23日 Qwen-Image-Edit-2511 开源发布”.",
  "waterfall": "这段视频记录了一道瀑布从悬崖倾泻而下、落进宁静湖面的壮丽景象。奔涌的水流是画面中心。周围草木葱茏，使风景更显自然秀美。镜头从高处俯瞰，观众能看到瀑布的完整落差和气势。整段视频展现大自然的力量与美。",
  "cad-01-twisted-hex-vase": "设计一个扭转的六边形花瓶。中空壳体约 150 毫米高，从 70 毫米的底部收窄至 50 毫米的瓶口。六边形截面从底到顶旋转 120 度，壁厚 2 毫米，底部封闭。",
  "cad-02-knurled-control-knob": "做一个直径 40 毫米、高 22 毫米的滚花旋钮。侧面为菱形滚花，顶部有凸起的指示线，设 6 毫米 D 形轴孔，侧面留 M3 紧定螺钉孔。",
  "cad-04-honeycomb-bracket": "设计一个 90 度安装角架，两片法兰均为 80 × 80 毫米、厚 5 毫米。两面用六边形蜂窝镂空减重，留四个 M5 安装孔，内角倒圆。",
  "cad-09-herringbone-planetary-gearbox": "建模一个模数 1.5 的人字齿行星齿轮级。中央太阳轮 18 齿，三个 18 齿行星轮与其啮合，内齿圈有 54 齿，用行星架连接三个行星轮轴。太阳轮、行星轮、齿圈和行星架分别着色。",
  "split-cook-props": "俯视角地牢探险素材包：宝箱、木桶、火把、木箱、瓮、门、剑、盾、史莱姆、骷髅、金币和战利品。整套素材保持同一种风格。",
  "split-cook-buildings": "角色扮演游戏建筑",
  "split-cook-icons": "魔法法术",
  "split-cook-logo": "游戏名称：“Loot Goblins”\n\n简介：一群哥布林在地牢里竞逐的探险游戏。",
  "split-nova-blitz": "霓虹风格的太空街机射击游戏，在发光的赛博朋克宇宙里迎战一波波外星战机。"
};
