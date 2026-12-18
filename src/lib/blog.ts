/**
 * Central blog catalogue. Add one entry here to publish an article on its own
 * route, the blog index, and (if newest) the homepage. Drafts never render.
 * Use actual publication dates (YYYY-MM-DD), not backdated placeholder dates.
 */
export const categories = [
  { id: 'european-vehicles', label: 'European vehicles' },
  { id: 'car-detailing', label: 'Car detailing' },
  { id: 'car-washing', label: 'Car washing' },
  { id: 'auto-repair', label: 'Auto repair' },
  { id: 'tires-wheels', label: 'Tires & wheels' },
] as const;
export type BlogCategory = typeof categories[number]['id'];
export type BlogLink = { label: string; href: string; description?: string };
export type BlogSection = {
  id: string; heading: string; paragraphs: string[];
  bullets?: string[];
  image?: { name: string; alt: string; caption: string };
  links?: BlogLink[];
};
export type BlogPost = {
  slug: string; title: string; description: string; category: BlogCategory;
  image: string; imageAlt: string; publishedAt?: string; updatedAt?: string;
  status: 'published' | 'draft'; service: string; serviceUrl: string;
  intro?: string[]; takeaway?: string; sections: BlogSection[];
  faq?: { question: string; answer: string }[];
  references?: BlogLink[]; relatedServices?: BlogLink[];
};

const detailing = '/services/car-detailing-calgary/';
const posts: BlogPost[] = [
  {
    slug: 'how-often-to-detail-your-car-calgary',
    title: 'How Often Should You Detail Your Car in Calgary?',
    description: 'Find a practical car detailing schedule for Calgary’s winter roads, summer dust and everyday driving, plus signs your vehicle needs deeper cleaning.',
    category: 'car-detailing', image: 'service-detailing-v2',
    imageAlt: 'An automotive detailer polishing a black European car in a detailing studio',
    publishedAt: '2026-12-18', status: 'published', service: 'Car Detailing', serviceUrl: detailing,
    intro: [
      'You can keep a vehicle clean without booking a full detail every time it gets dirty. The trick is choosing the right level of care for the way you drive. For Calgary motorists, that means paying attention to winter road residue, muddy spring roads, summer dust and what gets carried into the cabin.',
      'A useful schedule combines routine washing with deeper interior and exterior care when the condition calls for it. Here is how to build a detailing routine around your vehicle rather than a fixed calendar.'
    ],
    takeaway: 'Start with a thorough detail around spring and autumn, then adjust to the condition of your vehicle. Routine washing between detailing appointments is especially useful when road grime and salt build up. This is a planning guide, not a universal manufacturer requirement.',
    sections: [
      {id:'wash-or-detail', heading:'What is the difference between washing and detailing?', paragraphs:[
        'A car wash deals mainly with everyday dirt on the outside. A detail goes further, with targeted cleaning of the cabin and exterior surfaces, and optional treatments chosen for the condition of the vehicle. A wash is the sensible choice when loose dirt is the only problem; detailing is more useful when grime has accumulated in fabrics, crevices or on the paint.',
        'Not every detail requires paint correction or a coating. These are separate treatments, selected after evaluating the finish, rather than something to repeat at every appointment.'
      ], links:[{label:'Explore car washing in Calgary',href:'/services/car-wash-calgary/'},{label:'Compare our detailing services',href:detailing}]},
      {id:'seasonal-schedule',heading:'A detailing schedule for Calgary’s four seasons',paragraphs:[
        'Calgary’s winter road maintenance uses de-icing and traction materials, including salts and abrasives. Residue can collect around the wheels, lower panels and door sills, while wet footwear brings slush and grit inside. The City of Calgary’s road salt management plan explains why the materials used vary with road conditions.',
        'Use the seasons as reminders to inspect your vehicle. A well-maintained car may need less extensive care than a daily commuter exposed to dirt, pets or outdoor parking.'
      ],bullets:[
        'Winter: wash away accumulated road residue when conditions allow; inspect mats and carpets for trapped grit or moisture.',
        'Spring: consider a deeper interior clean and exterior decontamination assessment after the snow and slush season.',
        'Summer: clean dust and road film regularly; assess the finish after longer trips or outdoor parking.',
        'Autumn: refresh the cabin, inspect the paint and discuss suitable protection before winter driving.'
      ]},
      {id:'when-to-detail',heading:'How often should I book a full car detail?',paragraphs:[
        'If you drive daily or park outside, use a twice-yearly full-detail check-in as a starting point. Adjust it if the cabin becomes stained, exterior grime remains after a wash, or the car is heavily used. A garage-kept vehicle that is washed regularly may need less frequent deep cleaning.',
        'Look at what is actually dirty before choosing a package. Families, pet owners and drivers who spend long hours in the car may prefer more frequent interior-only care. Someone preparing a car for sale may want a one-off full detail instead.'
      ],bullets:[
        'Daily commuter: inspect your cabin and finish more often and book a detail when routine cleaning no longer addresses the buildup.',
        'Occasional or garage-kept vehicle: assess at seasonal changes and after particularly dirty journeys.',
        'Pet or family vehicle: prioritise upholstery, mats, crevices and material-appropriate stain treatment.'
      ],image:{name:'detail-interior',alt:'A detailer cleaning a car’s interior upholstery',caption:'Interior cleaning should be adapted to the materials, condition and use of the cabin.'}},
      {id:'signs-you-need-a-detail',heading:'Signs your car needs more than a routine wash',paragraphs:[
        'The condition of the vehicle matters more than the calendar. If a normal wash and vacuum are no longer enough, it may be time to request a condition assessment. Tell the detailer about the spots that are bothering you and any previous paint or coating work.'
      ],bullets:[
        'Persistent salt marks in mats or carpeting.',
        'Stains, pet hair or dirt trapped around seats and the centre console.',
        'Road film or bonded contamination still apparent after a careful wash.',
        'A dull-looking finish, visible swirl marks or surface imperfections that need assessment.'
      ]},
      {id:'choose-your-treatment',heading:'Choose the right interior, exterior or protection service',paragraphs:[
        'Interior detailing focuses on cabin surfaces and deeper cleaning. Exterior detailing goes beyond a routine wash to address suitable bonded contamination and finish care. A full detail combines both; the precise scope depends on vehicle condition, materials and your goals.',
        'If you want help improving paint appearance, discuss paint correction. If your goal is ongoing protection, ask about ceramic coating or paint protection film. Neither treatment eliminates the need for regular washing, and existing damage may require a different approach. Follow the care instructions for your particular vehicle and any installed protection.'
      ],links:[
        {label:'Interior car detailing',href:detailing+'interior-car-detailing-calgary/'},
        {label:'Exterior car detailing',href:detailing+'exterior-car-detailing-calgary/'},
        {label:'Full car detailing',href:detailing+'full-car-detailing-calgary/'},
        {label:'Paint correction',href:detailing+'paint-correction-calgary/'},
        {label:'Ceramic coating',href:detailing+'ceramic-coating-calgary/'},
        {label:'Paint protection film',href:detailing+'paint-protection-film-calgary/'}
      ],image:{name:'detail-polish',alt:'A professional polishing tool being used on a vehicle’s painted surface',caption:'Paint correction is a separate treatment chosen according to the condition of the finish.'}},
      {id:'between-appointments',heading:'Keep your vehicle looking its best between details',paragraphs:[
        'Clear loose debris from mats and storage areas, address spills promptly with material-appropriate products, and wash the exterior as needed rather than letting grime accumulate. Avoid using an abrasive cloth or household cleaner on sensitive trim, screens or paint.',
        'Check the cleaning guidance in your owner’s manual. For example, Volvo’s EX30 exterior-care guide recommends prompt cleaning after exposure to corrosive contaminants. Follow the instructions for your own make and model, especially if it has a special finish, film or coating.'
      ]},
      {id:'book-local',heading:'Find the right detailing service in Calgary',paragraphs:[
        'GTB AUTO offers interior, exterior and full detailing, as well as paint correction, ceramic coating, paint protection film, engine bay detailing and headlight restoration at 7330 Macleod Trail SE. Tell us the year, make and model of your vehicle, the areas you would like addressed and when you can bring it in.',
        'We can discuss which treatment fits your goals and vehicle condition before you confirm an appointment.'
      ]}
    ],
    faq:[
      {question:'Is a car wash the same as a full detail?',answer:'No. Routine washing removes everyday exterior dirt, while detailing involves more thorough, targeted cleaning and finish care. The scope depends on the treatment you choose.'},
      {question:'Can I detail only the inside of my car?',answer:'Yes. Interior car detailing is an option at GTB AUTO. Tell us about the cabin materials, pet hair, stains or salt residue when you request service.'},
      {question:'Should I detail my car before or after winter?',answer:'Both can be useful. An autumn inspection helps you plan for winter, while a spring refresh can address grime and debris left by the colder months. Choose the service according to the vehicle’s condition.'},
      {question:'How often does a ceramic-coated car need cleaning?',answer:'A coating still requires regular care. Follow the specific coating product’s maintenance instructions and your vehicle manufacturer’s cleaning guidance.'},
      {question:'Can I get a detailing quote before booking?',answer:'Yes. Share your vehicle and requested treatment, then discuss the scope and pricing. A final estimate may depend on the vehicle’s size and condition.'}
    ],
    references:[
      {label:'City of Calgary — Road salt management',href:'https://www.calgary.ca/roads/conditions/snow-ice-salt.html'},
      {label:'Volvo Canada — EX30 exterior hand-washing guidance',href:'https://www.volvocars.com/en-ca/support/car/ex30/article/b08a6f99ce034ef1c0a8b04a55c80023-54e7d249d3a88082c0a8cc371ba1661c-8664b2fa77a7e089c0a8296870d1a409/'}
    ],
    relatedServices:[
      {label:'Full car detailing',href:detailing+'full-car-detailing-calgary/',description:'Interior and exterior care in one appointment.'},
      {label:'Interior detailing',href:detailing+'interior-car-detailing-calgary/',description:'Material-appropriate cabin cleaning.'},
      {label:'Car washing',href:'/services/car-wash-calgary/',description:'Routine exterior and everyday cleaning.'}
    ]
  },
  {
    slug:'winter-tire-change-calgary',title:'When to plan your winter tire change in Calgary',category:'tires-wheels',image:'winter',
    imageAlt:'A vehicle on a snowy Calgary road',description:'A practical guide to getting your wheels ready before colder weather arrives.',status:'published',service:'Tire Shop',serviceUrl:'/services/tire-shop-calgary/',
    sections:[
      {id:'plan-ahead',heading:'Plan before the weather changes',paragraphs:['Calgary’s weather can change quickly. Review your winter tire condition before the first cold spell and check availability for seasonal appointments.']},
      {id:'condition-fitment',heading:'Check condition and fitment',paragraphs:['Look for visible wear, damage and uneven wear patterns. Your vehicle manual and the tire sidewall provide useful fitment information. An experienced technician can help confirm the correct specification.']},
      {id:'prepare-appointment',heading:'Prepare for the appointment',paragraphs:['Share your make, model, year and whether your tires are already mounted on wheels. Ask about available installation options before you book.']}
    ],
    relatedServices:[{label:'Tire shop in Calgary',href:'/services/tire-shop-calgary/'},{label:'Auto repair and maintenance',href:'/services/car-repair-calgary/'}]
  },
  {
    slug:'european-car-maintenance-checklist',title:'A European car maintenance checklist',category:'european-vehicles',image:'diagnostics',
    imageAlt:'Technician inspecting a European car with diagnostic equipment',description:'What to consider when planning routine care for your European vehicle.',status:'published',service:'European Car Specialists',serviceUrl:'/services/european-car-specialists-calgary/',
    sections:[
      {id:'vehicle-schedule',heading:'Start with the vehicle schedule',paragraphs:['Follow the maintenance schedule and specifications in your owner’s manual. Keep a record of previous maintenance and note any outstanding work.']},
      {id:'pay-attention',heading:'Pay attention to changes',paragraphs:['Make a note of new noises, vibration or dashboard warnings. Tell your service provider when the change started and the conditions in which it happens.']},
      {id:'next-service',heading:'Discuss the next service',paragraphs:['Share your make, model, year and mileage to help the shop understand the maintenance history. Confirm the recommended scope before proceeding.']}
    ],
    relatedServices:[{label:'European car specialists',href:'/services/european-car-specialists-calgary/'},{label:'European maintenance',href:'/services/european-car-specialists-calgary/maintenance-calgary/'}]
  },
  {
    slug:'interior-detailing-after-calgary-winter',title:'Interior detailing after a Calgary winter',category:'car-detailing',image:'interior',
    imageAlt:'Clean vehicle interior with premium upholstery',description:'Simple ways to refresh a vehicle after months of snow, slush and dirt.',status:'published',service:'Car Detailing',serviceUrl:detailing,
    sections:[
      {id:'start-cabin',heading:'Start with the cabin',paragraphs:['Remove personal items and shake out or clean removable mats according to their care instructions. Inspect carpets for accumulated moisture and road grime.']},
      {id:'match-material',heading:'Match the cleaning method to the material',paragraphs:['Different upholstery, trim and screens require different care. Use cleaning products intended for the material and follow their instructions.']},
      {id:'detailing-appointment',heading:'Discuss a detailing appointment',paragraphs:['Describe the areas that need help and the type of interior finish. Ask what is included in a detailing package and how long the vehicle may need to be available.']}
    ],
    relatedServices:[{label:'Interior detailing',href:detailing+'interior-car-detailing-calgary/'},{label:'Full car detailing',href:detailing+'full-car-detailing-calgary/'}]
  }
];
export const categoryLabel = (id: BlogCategory) => categories.find(c=>c.id===id)?.label || id;
export const articleUrl = (post:BlogPost) => '/blog/'+post.slug+'/';
export const categoryUrl = (id:BlogCategory) => '/blog/#category-'+id;
export const publishedPosts = posts.filter(p=>p.status==='published').sort((a,b)=>(b.publishedAt||'').localeCompare(a.publishedAt||''));
export const latestPosts = (count=3) => publishedPosts.slice(0,count);
export const relatedPosts = (post:BlogPost,count=3) => [...publishedPosts.filter(p=>p.slug!==post.slug&&p.category===post.category),...publishedPosts.filter(p=>p.slug!==post.slug&&p.category!==post.category)].slice(0,count);
export function readMinutes(post:BlogPost){
  const parts=[post.title,post.description,...(post.intro||[]),post.takeaway||'',...post.sections.flatMap(s=>[s.heading,...s.paragraphs,...(s.bullets||[])]),...(post.faq||[]).flatMap(f=>[f.question,f.answer])];
  return Math.max(1,Math.ceil(parts.join(' ').split(/\s+/).filter(Boolean).length/220));
}
export const formatPostDate=(date:string)=>new Intl.DateTimeFormat('en-CA',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'));
