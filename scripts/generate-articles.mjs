import fs from "fs";
import path from "path";
import matter from "gray-matter";

const OUT_DIR = path.join(process.cwd(), "content", "articles");
fs.mkdirSync(OUT_DIR, { recursive: true });

const IMG = {
  desertRoad: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=80",
  desertDunes: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1600&q=80",
  mountainLake: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=1600&q=80",
  mountainDusk: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1600&q=80",
  cityNight: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80",
  skyline: "https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=1600&q=80",
  starrySky: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&q=80",
  mountainSunrise: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1600&q=80",
  lakeReflection: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=1600&q=80",
  forestRoad: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&q=80",
  mountainRange: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80",
  cityStreet: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=80",
  desertStars: "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?w=1600&q=80",
  duneSand: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1600&q=80",
  wideMountain: "https://images.unsplash.com/photo-1500049216720-e7ef7d5ba59d?w=1600&q=80",
};

const authors = {
  staff: "Nevada Pulse Staff",
  cruz: "Marisol Cruz",
  hendricks: "Owen Hendricks",
  vong: "Priya Vong",
  delgado: "Ray Delgado",
  ashworth: "Claire Ashworth",
};

const roles = {
  cruz: "State Politics Reporter",
  hendricks: "Business Reporter",
  vong: "Culture Reporter",
  delgado: "Contributing Columnist",
  ashworth: "Community Reporter",
};

function p(...lines) {
  return lines.join("\n\n");
}

const articles = [];

function add(entry) {
  articles.push(entry);
}

/* ---------------- NEVADA (7) ---------------- */

add({
  title: "Nevada Is Reinventing What Growth Looks Like in the Desert",
  slug: "nevada-reinventing-growth-in-the-desert",
  excerpt:
    "Communities across the state are balancing development, infrastructure, water, and quality of life as Nevada's population keeps climbing.",
  date: "2026-07-30",
  author: authors.staff,
  category: "nevada",
  location: "Statewide",
  image: IMG.desertDunes,
  featured: true,
  breaking: false,
  tags: ["Nevada", "Growth", "Community"],
  body: p(
    "Nevada added more new residents last year than at any point since before the pandemic, and the state's planners are running out of easy answers for where those people will live, work, and drive. From the outer edges of the Las Vegas Valley to the industrial corridors east of Reno, the same question keeps surfacing in public meetings: how much growth can the desert actually absorb?",
    "The answer, increasingly, is that growth itself is changing shape. Instead of sprawling subdivisions built far from job centers, developers are clustering housing closer to transit corridors and employment hubs. County planners in both Clark and Washoe counties say the shift is partly market-driven and partly a response to water constraints that make low-density sprawl harder to justify.",
    "**Water remains the quiet variable behind every growth conversation.** Nevada draws a fixed allocation from the Colorado River, and utilities in the south have spent the past decade retrofitting golf courses, medians, and parks with drought-tolerant landscaping. Officials say those efforts have created enough headroom for continued growth, but only if new development keeps pace with conservation gains rather than outrunning them.",
    "Rural counties are watching the same trends with a different set of concerns. Community leaders in Elko and Humboldt counties argue that state housing policy is written with Las Vegas and Reno in mind, leaving small towns without the tools to manage their own, smaller-scale growth pressures tied to mining and logistics jobs.",
    "What ties the debate together, planners say, is a shared recognition that Nevada's old growth model — cheap land, wide roads, low water prices — is no longer available in the way it once was. The state's next chapter of development will be defined less by how much gets built and more by how carefully it gets placed."
  ),
});

add({
  title: "Water Managers Brace for a Tighter Colorado River Allocation",
  slug: "water-managers-brace-tighter-colorado-river-allocation",
  excerpt:
    "Southern Nevada's water authority is preparing conservation programs for a future where the state's river allocation shrinks further.",
  date: "2026-07-24",
  author: authors.cruz,
  authorRole: roles.cruz,
  category: "nevada",
  location: "Southern Nevada",
  image: IMG.desertDunes,
  featured: false,
  breaking: false,
  tags: ["Water", "Colorado River", "Policy"],
  body: p(
    "Southern Nevada's water managers say they are preparing for scenarios that once seemed unlikely: further cuts to the state's already small share of the Colorado River. Nevada holds the smallest allocation of the seven basin states, but its per-person conservation programs have made it a model that other states now study.",
    "The Southern Nevada Water Authority has spent years paying residents to remove grass, restricting new pools in some developments, and banning ornamental turf outright in new construction. Officials say those measures have kept total water use flat even as the region's population has grown by hundreds of thousands of people.",
    "Still, agency leaders caution that conservation alone will not solve a structural imbalance on the river. Snowpack in the river's headwaters has been below average in six of the past ten years, and reservoir levels at Lake Mead remain a persistent concern for every community that depends on it.",
    "For now, Nevada's approach is being held up as evidence that a state can keep growing while using less water — but only with sustained political will behind conservation rules that are not always popular with homeowners or developers."
  ),
});

add({
  title: "Rural Counties Push Back on a One-Size-Fits-All Housing Bill",
  slug: "rural-counties-push-back-housing-bill",
  excerpt:
    "Lawmakers representing Nevada's rural counties say a statewide housing measure ignores the realities of small, spread-out communities.",
  date: "2026-07-18",
  author: authors.staff,
  category: "nevada",
  location: "Rural Nevada",
  image: IMG.forestRoad,
  featured: false,
  breaking: false,
  tags: ["Housing", "Rural Nevada", "Legislature"],
  body: p(
    "A housing bill designed to speed up permitting in Nevada's fast-growing metro areas is running into resistance from an unexpected direction: the state's rural counties, where officials say the legislation solves a problem they don't have while creating new ones they do.",
    "The measure would streamline approval timelines for multi-family housing near transit and job centers, a response to yearslong permitting backlogs in Clark and Washoe counties. But in rural Nevada, where housing pressure is driven more by mining employment cycles than population sprawl, county commissioners argue the bill's density requirements make little sense.",
    "\"We don't have a transit corridor to build density around,\" one Elko County commissioner told legislators during a recent hearing. \"What we have is a handful of available lots and a workforce that keeps growing faster than housing can be built.\"",
    "Legislative staff say they are drafting an amendment that would allow rural counties to opt into a modified version of the standards, tied to local job growth data rather than transit proximity. Whether that compromise satisfies both sides remains an open question heading into the bill's next committee hearing."
  ),
});

add({
  title: "Reno's Transit Overhaul Finally Gets a Firm Timeline",
  slug: "reno-transit-overhaul-firm-timeline",
  excerpt:
    "After years of studies, Reno's regional transit agency has set construction dates for its long-discussed bus rapid transit corridor.",
  date: "2026-07-10",
  author: authors.hendricks,
  authorRole: roles.hendricks,
  category: "nevada",
  location: "Reno",
  image: IMG.cityStreet,
  featured: false,
  breaking: false,
  tags: ["Transportation", "Reno"],
  body: p(
    "Reno commuters have heard promises about a faster bus corridor along Virginia Street for nearly a decade. This month, the Regional Transportation Commission gave the project something it has lacked until now: an actual construction calendar, with dedicated lanes expected to open in phases starting next year.",
    "The bus rapid transit line will connect the University of Nevada, Reno campus to midtown and downtown, with dedicated lanes meant to cut commute times during peak hours by nearly a third, according to agency projections. Business owners along the corridor have mixed feelings, with some worried about construction disruption and others eager for the foot traffic new stations could bring.",
    "Transit officials point to Reno's rapid population growth, driven in part by the logistics and technology jobs clustering in the Tahoe-Reno Industrial Center, as the reason the corridor can no longer wait. \"We built this city around cars for a long time,\" one agency planner said. \"This is the first real test of whether we can build it around something else too.\"",
    "Construction will proceed in three segments to minimize disruption to local businesses, with the full corridor expected to be operational within two years of groundbreaking."
  ),
});

add({
  title: "Henderson Schools Add Four New Campuses as Enrollment Climbs",
  slug: "henderson-schools-four-new-campuses",
  excerpt:
    "The Clark County School District is opening four new Henderson-area campuses to keep pace with the city's continued residential growth.",
  date: "2026-07-05",
  author: authors.ashworth,
  authorRole: roles.ashworth,
  category: "nevada",
  location: "Henderson",
  image: IMG.mountainSunrise,
  featured: false,
  breaking: false,
  tags: ["Education", "Henderson"],
  body: p(
    "Four new schools are set to open across Henderson over the next two academic years, part of a construction push aimed at relieving overcrowding in a city that has added thousands of new households in recent years.",
    "District officials say the new campuses, two elementary schools, a middle school, and an expanded high school annex, were sited using enrollment projections tied to active residential permits rather than current population alone, an approach meant to avoid the under-building that left some existing Henderson schools operating well above capacity.",
    "Parent groups have largely welcomed the expansion but raised questions about staffing, noting that new buildings do little to solve the district's ongoing teacher shortage. The district says it has budgeted for incentive pay at the new campuses to help with recruitment.",
    "Construction on the first two campuses is expected to finish in time for next fall's enrollment period, with the remaining two following a year later."
  ),
});

add({
  title: "Carson City Weighs a New Public Safety Communications Network",
  slug: "carson-city-public-safety-communications-network",
  excerpt:
    "City officials are considering a regional radio system upgrade meant to fix longstanding coverage gaps for first responders.",
  date: "2026-06-28",
  author: authors.staff,
  category: "nevada",
  location: "Carson City",
  image: IMG.mountainRange,
  featured: false,
  breaking: false,
  tags: ["Public Safety", "Carson City"],
  body: p(
    "Carson City supervisors are evaluating a proposal to join a regional emergency communications network that would replace an aging radio system responders say has left dangerous dead zones in the surrounding foothills.",
    "The current system, installed more than two decades ago, has struggled to keep pace with the city's expanding footprint and the terrain surrounding it. Fire officials say crews responding to wildland calls in the hills west of the city have lost radio contact during past incidents, a gap the new network is designed to close.",
    "The proposed system would be shared with neighboring Douglas and Lyon counties, splitting the cost of new towers and equipment across three jurisdictions rather than one. Supporters say the shared model is the only realistic way to fund the upgrade; skeptics on the board have asked for a clearer accounting of long-term maintenance costs before committing.",
    "A final vote is expected after a joint session with representatives from both neighboring counties later this year."
  ),
});

add({
  title: "Northern Nevada's Groundwater Fight Reaches a Turning Point",
  slug: "northern-nevada-groundwater-fight-turning-point",
  excerpt:
    "State regulators are weighing new pumping restrictions in a northern Nevada basin where ranchers and developers have competed for water rights for years.",
  date: "2026-06-20",
  author: authors.cruz,
  authorRole: roles.cruz,
  category: "nevada",
  location: "Northern Nevada",
  image: IMG.wideMountain,
  featured: false,
  breaking: false,
  tags: ["Water", "Northern Nevada", "Agriculture"],
  body: p(
    "A long-running dispute over groundwater rights in one of northern Nevada's agricultural basins is approaching a decision point, as state water regulators consider new pumping limits that ranchers say could reshape the region's farming economy.",
    "The basin has been designated as over-appropriated for years, meaning more water rights exist on paper than the aquifer can sustainably support. Ranching families with decades-old rights argue that newer commercial and residential claims should be curtailed first; developers counter that blanket restrictions would freeze growth in communities that have already planned around approved water rights.",
    "State engineers have proposed a phased curtailment order that would prioritize the oldest water rights during dry years, a framework that mirrors surface water law but has rarely been applied to groundwater in Nevada. A public comment period on the proposal closes next month.",
    "Whatever the outcome, water attorneys on both sides describe the case as a likely template for how the state handles similar conflicts in other stressed basins across rural Nevada."
  ),
});

/* ---------------- POLITICS (5) ---------------- */

add({
  title: "Legislature Returns to a Crowded Agenda on Housing and Water",
  slug: "legislature-returns-crowded-agenda-housing-water",
  excerpt:
    "Lawmakers reconvene this week facing a packed docket, with housing affordability and water policy expected to dominate floor debate.",
  date: "2026-07-28",
  author: authors.cruz,
  authorRole: roles.cruz,
  category: "politics",
  location: "Carson City",
  image: IMG.mountainRange,
  featured: true,
  breaking: false,
  tags: ["Legislature", "Policy"],
  body: p(
    "Nevada lawmakers return to Carson City this week with a docket that legislative staff describe as one of the most crowded in recent memory, anchored by competing housing bills and a water policy package years in the making.",
    "On housing, the split is familiar: urban lawmakers pushing to loosen density restrictions near job centers, and rural representatives warning that a single statewide framework ignores how differently housing pressure plays out across the state's sparsely populated counties. Leadership in both chambers say they expect the housing debate to run through committee well into the session.",
    "Water policy carries its own urgency. A bill to formalize groundwater curtailment procedures, drafted in response to ongoing basin disputes in the north, has drawn support from conservation groups and cautious opposition from agricultural interests worried about how curtailment priority would be decided.",
    "Budget writers, meanwhile, are working against a revenue forecast that came in softer than expected, complicating funding for both education initiatives and the public safety communications upgrades several counties have requested.",
    "Floor votes on the first housing measure are expected within the next two weeks, giving an early signal of how the rest of the session's priorities may unfold."
  ),
});

add({
  title: "Governor's Office Defends Budget Priorities Ahead of Special Session",
  slug: "governors-office-defends-budget-priorities",
  excerpt:
    "Administration officials say proposed spending cuts target administrative overhead rather than direct services, a claim legislative critics dispute.",
  date: "2026-07-15",
  author: authors.cruz,
  authorRole: roles.cruz,
  category: "politics",
  location: "Carson City",
  image: IMG.mountainRange,
  featured: false,
  breaking: false,
  tags: ["State Budget", "Governor"],
  body: p(
    "With a special budget session on the horizon, the governor's office has begun defending a set of proposed spending adjustments that administration officials say close a mid-year revenue shortfall without touching frontline services.",
    "Budget documents released this week show reductions concentrated in administrative positions across several agencies, along with a delay in planned technology upgrades for two state departments. Officials describe the approach as targeted trimming rather than the broader cuts some lawmakers had feared.",
    "Legislative Democrats and Republicans alike have questioned parts of the plan, particularly a proposed delay to a public-sector technology contract that several counties were counting on for updated case management systems. Budget committee chairs say they plan to request agency-by-agency briefings before the special session convenes.",
    "The administration maintains that the adjustments are temporary and tied to the current revenue forecast, not a signal of deeper cuts to come. Legislative fiscal analysts are expected to release an independent review of the proposal before lawmakers vote."
  ),
});

add({
  title: "Clark County Commission Race Tightens as Early Voting Opens",
  slug: "clark-county-commission-race-tightens",
  excerpt:
    "A closely watched Clark County Commission race has narrowed in recent polling, with both campaigns focused on growth and public safety.",
  date: "2026-07-08",
  author: authors.staff,
  category: "politics",
  location: "Las Vegas",
  image: IMG.cityNight,
  featured: false,
  breaking: false,
  tags: ["Elections", "Clark County"],
  body: p(
    "A Clark County Commission race that once looked like a comfortable lead for the incumbent has narrowed considerably as early voting opens, with both campaigns leaning heavily into growth management and public safety funding as their core messages.",
    "The incumbent has campaigned on a record of infrastructure investment, pointing to road and water projects completed during the current term. The challenger has focused on response times for emergency services in newer suburban developments, arguing that growth has outpaced public safety staffing.",
    "Local political analysts say turnout in the district's newer subdivisions could decide the race, since those precincts have historically voted at lower rates than more established neighborhoods. Both campaigns have ramped up canvassing efforts in those areas over the past month.",
    "Early voting locations across the county opened this week, with the election calendar allowing just under three weeks before ballots are due."
  ),
});

add({
  title: "Washoe County Election Officials Detail New Ballot Security Measures",
  slug: "washoe-county-ballot-security-measures",
  excerpt:
    "Washoe County's elections office has added new chain-of-custody tracking and public observation windows ahead of the upcoming election.",
  date: "2026-06-30",
  author: authors.staff,
  category: "politics",
  location: "Reno",
  image: IMG.mountainDusk,
  featured: false,
  breaking: false,
  tags: ["Elections", "Washoe County"],
  body: p(
    "Washoe County's elections office briefed local media this week on a set of new ballot security procedures, part of an ongoing effort to increase transparency after several elections cycles marked by public skepticism about vote-counting processes.",
    "The changes include expanded chain-of-custody logging for ballot transport between polling sites and the county's central counting facility, along with additional public observation windows during the tabulation process. Officials say the measures build on existing safeguards rather than replacing them.",
    "\"Every step already had a paper trail,\" the county's elections registrar said. \"What we're adding is more visibility into that trail for the public, so people don't have to just take our word for it.\"",
    "The county plans to publish a public dashboard tracking ballot counts in near real time during the upcoming election, a first for the office."
  ),
});

add({
  title: "A Push to Reform Nevada's Public Records Law Gains Momentum",
  slug: "push-reform-public-records-law",
  excerpt:
    "A bipartisan group of lawmakers is backing changes to Nevada's public records statute after years of complaints about slow agency responses.",
  date: "2026-06-22",
  author: authors.cruz,
  authorRole: roles.cruz,
  category: "politics",
  location: "Statewide",
  image: IMG.starrySky,
  featured: false,
  breaking: false,
  tags: ["Transparency", "Public Records"],
  body: p(
    "A bipartisan coalition of lawmakers is backing a bill to overhaul Nevada's public records law, responding to years of complaints from journalists, watchdog groups, and ordinary residents about agencies taking months to fulfill routine records requests.",
    "The proposal would set firmer response deadlines for state and local agencies and create a low-cost appeals process for requesters who believe a denial was improper. Current law allows agencies broad discretion in what counts as a reasonable timeline, a standard critics say has been stretched thin.",
    "Government associations representing county clerks have expressed concern about compliance costs for smaller counties with limited staff, and are pushing for a phased implementation timeline rather than an immediate statewide deadline.",
    "Supporters say the bill has more momentum than past reform efforts, in part because it has drawn co-sponsors from both parties who cite their own frustrating experiences requesting records as private citizens before taking office."
  ),
});

/* ---------------- BUSINESS (5) ---------------- */

add({
  title: "Las Vegas Convention Calendar Signals a Strong Year for Hospitality",
  slug: "las-vegas-convention-calendar-strong-hospitality-year",
  excerpt:
    "A packed convention schedule and steady leisure travel are pointing toward one of the strongest years on record for the Las Vegas hospitality sector.",
  date: "2026-07-27",
  author: authors.hendricks,
  authorRole: roles.hendricks,
  category: "business",
  location: "Las Vegas",
  image: IMG.skyline,
  featured: true,
  breaking: false,
  tags: ["Hospitality", "Tourism"],
  body: p(
    "Las Vegas is heading into the back half of the year with one of its fullest convention calendars in recent memory, a signal that the hospitality sector's recovery from earlier disruptions has moved into a period of sustained expansion.",
    "Convention and visitors authority data shows meeting and trade show bookings up significantly compared to the same period last year, with several major industry events returning after multi-year absences. Hotel operators say group business, which typically carries higher average spending than leisure travel alone, has been the key driver of revenue growth.",
    "Not every part of the sector is benefiting equally. Smaller, independently operated properties away from the main convention corridors report a more modest recovery, with some owners noting that leisure travelers have become more price-sensitive even as convention attendance climbs.",
    "Workforce shortages remain a persistent challenge across the industry, with hotel and event staffing agencies reporting that demand for skilled convention labor is outpacing the available workforce in several key roles.",
    "Industry analysts caution that the strength of the current calendar reflects bookings made years in advance, making it an imperfect predictor of hospitality demand further out, but for now, the numbers point toward a confident stretch for the sector."
  ),
});

add({
  title: "Reno-Sparks Industrial Market Keeps Absorbing New Warehouse Space",
  slug: "reno-sparks-industrial-market-warehouse-space",
  excerpt:
    "Warehouse and logistics space in the Reno-Sparks area continues to fill quickly, even as new construction adds millions of square feet to the market.",
  date: "2026-07-19",
  author: authors.hendricks,
  authorRole: roles.hendricks,
  category: "business",
  location: "Reno",
  image: IMG.cityStreet,
  featured: false,
  breaking: false,
  tags: ["Real Estate", "Logistics"],
  body: p(
    "The Reno-Sparks industrial market keeps defying predictions that it would eventually cool off. Brokers say new warehouse and distribution space continues to lease up quickly, even as developers add millions of square feet of new inventory tied to the Tahoe-Reno Industrial Center corridor.",
    "The region's appeal to logistics and manufacturing tenants rests on a familiar combination: proximity to major West Coast markets, relatively lower land costs than California, and rail and highway access that has improved steadily over the past decade.",
    "Commercial real estate brokers note a shift in tenant profile, with more advanced manufacturing and battery-related companies signing leases alongside the traditional e-commerce distribution tenants that first drove the market's growth. That diversification, brokers say, has made the market somewhat more resilient to swings in any single industry.",
    "Vacancy rates remain among the lowest in the region's history, though a wave of speculative construction now under development could test that tightness over the next two years."
  ),
});

add({
  title: "Henderson Startup Incubator Graduates Its Largest Class Yet",
  slug: "henderson-startup-incubator-largest-class",
  excerpt:
    "A Henderson-based business incubator says its newest cohort of startups is its biggest and most diverse since the program launched.",
  date: "2026-07-11",
  author: authors.hendricks,
  authorRole: roles.hendricks,
  category: "business",
  location: "Henderson",
  image: IMG.mountainSunrise,
  featured: false,
  breaking: false,
  tags: ["Startups", "Small Business"],
  body: p(
    "A Henderson business incubator graduated its largest cohort to date this month, a milestone organizers point to as evidence that Nevada's entrepreneurial ecosystem is expanding beyond its traditional hospitality and gaming roots.",
    "The 14-company cohort spans logistics software, medical device startups, and several consumer products companies, a broader mix than earlier classes that leaned heavily toward hospitality-adjacent technology. Program leaders say the diversification reflects both deliberate recruitment and a genuine increase in local startup activity.",
    "Access to capital remains the biggest hurdle graduates describe, with several founders noting that Nevada still lacks the density of early-stage venture funds found in neighboring California. To help bridge that gap, the incubator has started connecting graduates directly with out-of-state investors through quarterly pitch events.",
    "Organizers say they plan to expand the program's capacity next year in response to a growing applicant pool, though they are still finalizing funding for the expansion."
  ),
});

add({
  title: "Rural Nevada Mining Towns See a Careful Return of Investment",
  slug: "rural-nevada-mining-towns-return-investment",
  excerpt:
    "New mineral exploration projects are bringing jobs and cautious optimism back to several of Nevada's historic mining communities.",
  date: "2026-07-02",
  author: authors.delgado,
  authorRole: roles.hendricks,
  category: "business",
  location: "Rural Nevada",
  image: IMG.duneSand,
  featured: false,
  breaking: false,
  tags: ["Mining", "Rural Nevada"],
  body: p(
    "A string of new mineral exploration projects is bringing renewed investment to several of Nevada's historic mining towns, communities that have seen employment rise and fall with commodity cycles for well over a century.",
    "State geologists say Nevada remains one of the most actively explored regions in the country for gold and lithium, with several projects moving from exploration into early development stages this year. Local officials in the affected counties describe the investment as welcome but are wary of over-committing town budgets to an industry known for volatility.",
    "\"We've seen booms turn into busts before,\" one county economic development director said. \"The towns that do well are the ones that use mining money to build something that outlasts the mine.\"",
    "That has meant steering some new tax revenue toward infrastructure and small-business grants rather than one-time projects, a strategy several rural counties have adopted after past downturns left them with underused facilities and few reserves."
  ),
});

add({
  title: "Small Businesses Navigate Rising Commercial Lease Costs Statewide",
  slug: "small-businesses-rising-commercial-lease-costs",
  excerpt:
    "Owners of small retail and service businesses across Nevada say rising lease rates are forcing difficult decisions about location and staffing.",
  date: "2026-06-25",
  author: authors.hendricks,
  authorRole: roles.hendricks,
  category: "business",
  location: "Statewide",
  image: IMG.cityStreet,
  featured: false,
  breaking: false,
  tags: ["Small Business", "Real Estate"],
  body: p(
    "From strip malls in Henderson to storefronts along Reno's Midtown district, small business owners across Nevada say rising commercial lease rates are forcing tough tradeoffs between location, staffing, and prices they charge customers.",
    "Commercial real estate data shows retail lease rates climbing in most of the state's population centers over the past two years, driven by strong demand for well-located space even as some larger retailers have pulled back. For small, independently owned businesses operating on thinner margins, the increases can be difficult to absorb.",
    "Several business owners interviewed said they have delayed hiring or scaled back hours rather than raise prices further, worried about losing price-sensitive customers. Others have relocated to secondary corridors with lower rents, betting that loyal customers will follow.",
    "Economic development officials in multiple counties say they are exploring small-business rent assistance programs, though funding for such efforts remains limited and unevenly distributed across the state."
  ),
});

/* ---------------- TECHNOLOGY (4) ---------------- */

add({
  title: "Data Center Boom Reshapes Nevada's Energy Planning",
  slug: "data-center-boom-reshapes-energy-planning",
  excerpt:
    "A wave of new data center construction is forcing Nevada utilities to rethink long-term energy capacity planning.",
  date: "2026-07-26",
  author: authors.vong,
  authorRole: "Technology Reporter",
  category: "technology",
  location: "Statewide",
  image: IMG.starrySky,
  featured: true,
  breaking: false,
  tags: ["Data Centers", "Energy"],
  body: p(
    "Nevada's utilities are rewriting long-term capacity plans as a wave of new data center projects moves through the development pipeline, a shift that regulators say could reshape the state's energy mix over the next decade.",
    "The projects, concentrated in northern Nevada's industrial corridors and pockets of the Las Vegas Valley, draw companies with a familiar mix of incentives: available land, competitive power rates, and proximity to fiber infrastructure built up over years of prior technology investment.",
    "Utility planners say individual data center campuses can require power loads comparable to a small city, a demand profile that complicates efforts to plan renewable energy buildout on predictable timelines. Several utilities have proposed new large-load tariff structures meant to ensure new facilities pay their fair share of grid upgrade costs.",
    "Environmental groups have raised questions about whether the energy demand will slow the state's transition away from fossil fuel generation, while economic development officials counter that the projects bring substantial property tax revenue to counties that have struggled to diversify beyond mining and hospitality.",
    "Regulators are expected to weigh in on the proposed tariff structures later this year, a decision that could influence where and how quickly future data center projects move forward."
  ),
});

add({
  title: "Las Vegas Public Schools Pilot an AI Tutoring Program",
  slug: "las-vegas-schools-ai-tutoring-pilot",
  excerpt:
    "A handful of Clark County schools are testing an AI-assisted tutoring tool aimed at helping students catch up in math and reading.",
  date: "2026-07-16",
  author: authors.vong,
  authorRole: "Technology Reporter",
  category: "technology",
  location: "Las Vegas",
  image: IMG.cityNight,
  featured: false,
  breaking: false,
  tags: ["AI", "Education Technology"],
  body: p(
    "A small group of Clark County schools has begun piloting an AI-assisted tutoring tool designed to give struggling students extra practice in math and reading outside regular class time, part of a broader push by the district to explore education technology.",
    "District officials describe the tool as a supplement to, not a replacement for, classroom instruction, with teachers retaining oversight of student progress and the ability to override the software's recommendations. The pilot includes built-in reporting meant to flag students who may need additional in-person support.",
    "Parent reaction has been mixed. Some appreciate the additional practice opportunities for their children; others have raised questions about data privacy and how long student interaction data is retained by the vendor.",
    "The district says it will evaluate results at the end of the semester before deciding whether to expand the program to additional schools."
  ),
});

add({
  title: "Henderson's New Innovation District Courts Cleantech Startups",
  slug: "henderson-innovation-district-cleantech-startups",
  excerpt:
    "Henderson officials are marketing a new innovation district as a hub for clean energy and advanced manufacturing startups.",
  date: "2026-07-06",
  author: authors.vong,
  authorRole: "Technology Reporter",
  category: "technology",
  location: "Henderson",
  image: IMG.mountainSunrise,
  featured: false,
  breaking: false,
  tags: ["Clean Technology", "Startups"],
  body: p(
    "Henderson officials have launched a marketing push aimed at attracting clean energy and advanced manufacturing startups to a newly designated innovation district on the city's east side, hoping to build on the momentum of the region's existing battery and clean energy manufacturers.",
    "The district offers streamlined permitting and reduced impact fees for qualifying companies, an approach city economic development staff say is meant to compete directly with similar incentive packages offered in neighboring states.",
    "Early tenants include a handful of battery component suppliers and a solar hardware startup relocating from California, according to city officials. Supporters say the district benefits from Henderson's existing industrial infrastructure and its proximity to the workforce already trained by larger manufacturers in the area.",
    "City council members have asked staff to report back annually on job creation tied to the incentives, a condition added after past incentive programs drew criticism for insufficient tracking of promised outcomes."
  ),
});

add({
  title: "State Agencies Modernize Aging Software Systems Under New Contract",
  slug: "state-agencies-modernize-aging-software-systems",
  excerpt:
    "Nevada has signed a multi-year contract to replace decades-old case management software used across several state agencies.",
  date: "2026-06-27",
  author: authors.vong,
  authorRole: "Technology Reporter",
  category: "technology",
  location: "Statewide",
  image: IMG.mountainRange,
  featured: false,
  breaking: false,
  tags: ["Public-Sector Technology"],
  body: p(
    "Nevada has finalized a multi-year contract to replace case management software used across several state agencies, systems that in some cases date back more than two decades and have become increasingly difficult and expensive to maintain.",
    "The modernization effort, which state technology officials say has been discussed for years without securing sustained funding, will roll out in phases starting with health and human services agencies before expanding to other departments.",
    "Officials point to reduced processing times and improved data sharing between agencies as the main benefits, though they acknowledge the transition carries risk. Similar modernization projects in other states have faced delays and cost overruns, a history the contract's oversight committee says it is watching closely.",
    "Legislative budget staff have asked for quarterly progress updates throughout the rollout, a condition attached to the funding after past technology projects drew scrutiny over transparency."
  ),
});

/* ---------------- TRAVEL / BEYOND THE LIGHTS (6) ---------------- */

add({
  title: "Beyond the Lights: What Nevada's Back Roads Are Trying to Tell You",
  slug: "beyond-the-lights-nevada-back-roads",
  excerpt:
    "An editorial journey through Nevada's rural highways reveals a state defined as much by open space as it is by its cities.",
  date: "2026-07-29",
  author: authors.ashworth,
  authorRole: roles.ashworth,
  category: "travel",
  location: "Rural Nevada",
  image: IMG.desertRoad,
  featured: true,
  breaking: false,
  tags: ["Road Trip", "Rural Nevada"],
  body: p(
    "There is a version of Nevada that most visitors never see, one that begins where the last casino sign disappears in the rearview mirror. It unfolds along two-lane highways that stretch toward mountain ranges with names most Nevadans themselves couldn't place on a map — the Rubies, the Toiyabes, the Snake Range.",
    "*This is the Nevada of long sightlines and small towns*, where a single gas station sometimes serves as the only business for fifty miles. Locals will tell you the emptiness is the point. Highway 50, still marketed with self-aware pride as \"The Loneliest Road in America,\" draws a small but devoted stream of travelers each year specifically because of how little stands between one town and the next.",
    "What's easy to miss on a quick drive-through is how much life exists in that apparent emptiness. Ranching families have worked the same land for generations. Small museums preserve mining and railroad history with more care than their modest buildings suggest. Diners along the route serve as informal town halls, where you'll hear more honest talk about water rights and school funding than in any legislative hearing.",
    "For a state so often defined by its bright, dense urban corridors, the back roads offer a necessary correction: Nevada is, geographically, one of the emptiest states in the country, and that emptiness is not absence. It's identity.",
    "The next several stories in this series follow specific stretches of that identity, from the shoreline drives of Lake Tahoe to the quiet trails of Great Basin National Park. Taken together, they make the case that Nevada's real character lives as much in its distances as in its skylines."
  ),
});

add({
  title: "Red Rock Canyon in the Off-Season: Nevada's Quietest Great Escape",
  slug: "red-rock-canyon-off-season",
  excerpt:
    "Fall and winter visits to Red Rock Canyon offer cooler temperatures, thinner crowds, and a different way to experience the landscape.",
  date: "2026-07-21",
  author: authors.ashworth,
  authorRole: roles.ashworth,
  category: "travel",
  location: "Southern Nevada",
  image: IMG.desertDunes,
  featured: false,
  breaking: false,
  tags: ["Red Rock", "Outdoor Recreation"],
  body: p(
    "Most visitors to Red Rock Canyon National Conservation Area arrive in the punishing heat of summer, when the 13-mile scenic drive is often the only realistic way to see the park without risking heat exhaustion on the trails. The smarter visit, longtime hikers say, comes later in the year.",
    "From late fall through early spring, daytime temperatures at Red Rock typically settle into a comfortable range for hiking, and the crowds that pack the visitor center parking lot in July thin out considerably. Trails like Calico Tanks and Icebox Canyon, often uncomfortably crowded in summer, become genuinely peaceful.",
    "Rangers recommend arriving early regardless of season, both to secure parking, which still fills up on weekends, and to catch the canyon walls in the low morning light that gives the park's namesake red sandstone its deepest color.",
    "For visitors with more time, the nearby town of Blue Diamond offers a quieter overnight base than the Las Vegas Strip, putting the park's western trailheads within a ten-minute drive."
  ),
});

add({
  title: "Lake Tahoe's Nevada Shoreline Offers a Different Kind of Getaway",
  slug: "lake-tahoe-nevada-shoreline-getaway",
  excerpt:
    "The Nevada side of Lake Tahoe trades California's crowded beaches for quieter coves and a slower pace.",
  date: "2026-07-14",
  author: authors.ashworth,
  authorRole: roles.ashworth,
  category: "travel",
  location: "Northern Nevada",
  image: IMG.mountainLake,
  featured: false,
  breaking: false,
  tags: ["Lake Tahoe", "Outdoor Recreation"],
  body: p(
    "Ask most travelers about Lake Tahoe and they'll picture the California side, with its crowded beaches and busy lakefront towns. Nevada's stretch of shoreline, running from Crystal Bay down to Zephyr Cove, tells a quieter story.",
    "State parks along the eastern shore, including Sand Harbor and Cave Rock, offer some of the clearest water access on the entire lake, with a fraction of the crowds found on comparable California beaches during peak summer weekends. The Tahoe East Shore Trail, a paved path connecting several of these access points, has become popular with cyclists looking for lake views without traffic.",
    "Incline Village and Zephyr Cove provide lodging options that skew smaller and quieter than the resort towns across the state line, a draw for visitors looking to use Tahoe as a base for hiking and paddling rather than nightlife.",
    "Locals note that water levels and trail conditions shift meaningfully by season, and recommend checking current conditions before planning shoreline hikes in early summer, when snowmelt can leave some trailheads inaccessible."
  ),
});

add({
  title: "Historic Virginia City Balances Tourism and Preservation",
  slug: "historic-virginia-city-tourism-preservation",
  excerpt:
    "One of Nevada's best-preserved mining towns is working to grow its visitor economy without losing what makes it historically significant.",
  date: "2026-07-03",
  author: authors.ashworth,
  authorRole: roles.ashworth,
  category: "travel",
  location: "Northern Nevada",
  image: IMG.forestRoad,
  featured: false,
  breaking: false,
  tags: ["Historic Towns", "Heritage"],
  body: p(
    "Perched in the hills above Carson City, Virginia City has spent more than a century trading on its Comstock Lode mining history, and town leaders say the challenge now is keeping that history intact while the visitor economy it supports keeps growing.",
    "The town's wooden boardwalks and preserved 19th-century storefronts draw a steady stream of day-trippers, particularly during summer weekends and the town's annual heritage events. Preservation officials say the National Historic Landmark designation covering much of downtown has helped prevent the kind of redevelopment that has erased similar mining-era towns elsewhere in the West.",
    "That protection comes with tension. Business owners say strict preservation rules can make routine building maintenance slower and more expensive than in towns without historic designation, while preservationists argue the rules are exactly why Virginia City still looks like Virginia City.",
    "A recently formed town committee is working on a compromise framework meant to streamline approval for maintenance projects that don't alter historic building exteriors, an effort both sides describe as a reasonable middle ground."
  ),
});

add({
  title: "A Weekend Guide to Nevada's Basin and Range Byways",
  slug: "weekend-guide-basin-range-byways",
  excerpt:
    "A curated weekend route through Nevada's basin-and-range country hits mountain passes, ghost towns, and hot springs.",
  date: "2026-06-24",
  author: authors.ashworth,
  authorRole: roles.ashworth,
  category: "travel",
  location: "Rural Nevada",
  image: IMG.mountainDusk,
  featured: false,
  breaking: false,
  tags: ["Scenic Highways", "Weekend Trips"],
  body: p(
    "Nevada's basin-and-range landscape, alternating mountain ranges and flat valley floors, was formed by geological forces stretching the earth's crust over millions of years. It also happens to make for one of the more distinctive road trips in the American West.",
    "A well-planned weekend route can string together several of the region's highlights without excessive backtracking. A short guide follows below.",
    "- **Day one**: Start in Ely and drive the Success Loop for sweeping views of the surrounding ranges before continuing toward the ghost town of Cherry Creek.\n- **Day two**: Head south toward Spring Valley, stopping at one of the region's undeveloped hot springs for a soak before continuing to a small-town diner for dinner.\n- **Day three**: Finish with a slow drive along a stretch of Highway 50, timing the return trip for golden-hour light across the valley floors.",
    "Cell service is unreliable across much of the route, and gas stations can be more than an hour apart in places, so travelers should plan fuel stops carefully and carry extra water regardless of season.",
    "For those willing to trade convenience for scenery, few weekend trips in the country offer this much open space with this little traffic."
  ),
});

add({
  title: "Great Basin National Park Remains Nevada's Best-Kept Secret",
  slug: "great-basin-national-park-best-kept-secret",
  excerpt:
    "Despite dark skies, ancient trees, and limestone caves, Great Basin National Park remains one of the least visited parks in the country.",
  date: "2026-06-17",
  author: authors.ashworth,
  authorRole: roles.ashworth,
  category: "travel",
  location: "Rural Nevada",
  image: IMG.starrySky,
  featured: false,
  breaking: false,
  tags: ["State Parks", "Great Basin"],
  body: p(
    "Great Basin National Park sits near Nevada's eastern border, far enough from any major city that it remains one of the least visited national parks in the country despite offering some of the darkest night skies and oldest trees on the continent.",
    "The park's bristlecone pine groves include trees estimated to be more than 4,000 years old, among the oldest living organisms on Earth. A moderate hike from the Wheeler Peak trailhead leads to a grove accessible to most visitors without technical climbing.",
    "Below ground, Lehman Caves offers a different kind of attraction: a limestone cave system with formations that rangers say took hundreds of thousands of years to develop. Ranger-led tours run daily during peak season, with reservations recommended.",
    "Park staff say the isolation that keeps visitor numbers low is also what preserves the experience that draws repeat visitors. \"You can stand at 10,000 feet and not see another light for fifty miles,\" one ranger said. \"That's getting harder to find anywhere.\""
  ),
});

/* ---------------- ENTERTAINMENT (5) ---------------- */

add({
  title: "Poster Wall: Five Nevada Shows Worth Planning Your Month Around",
  slug: "poster-wall-five-nevada-shows",
  excerpt:
    "A statewide roundup of theater, music, and gallery events worth building a weekend around this month.",
  date: "2026-07-25",
  author: authors.vong,
  authorRole: roles.vong,
  category: "entertainment",
  location: "Statewide",
  image: IMG.cityNight,
  featured: false,
  breaking: false,
  tags: ["Arts", "Culture"],
  body: p(
    "Nevada's arts calendar has grown well beyond its largest venues in recent years, with smaller galleries, community theaters, and independent music spaces filling out a genuinely statewide scene. Here are five events worth planning a weekend around this month.",
    "1. **A community theater revival in Henderson** brings a beloved regional play back to the stage after a decade-long absence, with a cast drawn largely from local high school and college programs.\n2. **A rotating gallery show in Reno's Midtown district** features six emerging Nevada photographers working across documentary and landscape traditions.\n3. **An outdoor concert series in Carson City** continues its summer run with a lineup leaning heavily on regional folk and Americana acts.\n4. **A film retrospective in downtown Las Vegas** revisits a decade of independent films shot on location across the state.\n5. **A small-press book fair in southern Nevada** gathers regional authors and publishers for readings and panel discussions.",
    "Ticket prices and availability vary widely, and several of these events, particularly the gallery show and book fair, are free to attend. Organizers across the state say demand for smaller, community-scale arts events has grown steadily as audiences look for alternatives to larger, pricier productions."
  ),
});

add({
  title: "Reno's Mural Scene Is Becoming a Destination of Its Own",
  slug: "renos-mural-scene-becoming-destination",
  excerpt:
    "A growing collection of large-scale murals across downtown Reno has turned ordinary walls into a walkable public art tour.",
  date: "2026-07-13",
  author: authors.vong,
  authorRole: roles.vong,
  category: "entertainment",
  location: "Reno",
  image: IMG.cityStreet,
  featured: false,
  breaking: false,
  tags: ["Arts", "Murals"],
  body: p(
    "What started as a handful of scattered murals in downtown Reno has grown into something closer to an open-air gallery, with dozens of large-scale works now covering building facades across several downtown blocks.",
    "The city's public art program, working alongside local business associations, has commissioned much of the recent expansion, pairing local artists with building owners willing to donate wall space. Organizers say the murals have become an unofficial walking tour, with visitors using informal online maps to plan routes between pieces.",
    "Local artists credit the program with providing a rare source of paid, large-scale commission work in a city that has historically sent its most ambitious muralists elsewhere for opportunities. Several artists interviewed said the visibility has led directly to commissions outside the program.",
    "City officials are now considering a formal self-guided tour app, citing the informal maps' popularity as evidence of demand, though funding for the project has not yet been finalized."
  ),
});

add({
  title: "Henderson's Restaurant Week Highlights a Growing Dining Identity",
  slug: "henderson-restaurant-week-dining-identity",
  excerpt:
    "Henderson's annual restaurant week showcased a dining scene increasingly distinct from its larger neighbor to the west.",
  date: "2026-07-04",
  author: authors.vong,
  authorRole: roles.vong,
  category: "entertainment",
  location: "Henderson",
  image: IMG.mountainSunrise,
  featured: false,
  breaking: false,
  tags: ["Dining", "Community Events"],
  body: p(
    "Henderson's annual restaurant week wrapped up this week with participation from a record number of independently owned restaurants, an event organizers say reflects a dining scene that has developed its own identity separate from the Las Vegas Strip a short drive away.",
    "Unlike the Strip's celebrity-chef-driven dining culture, Henderson's participating restaurants leaned heavily toward family-owned, first-generation immigrant-run kitchens representing a wide range of cuisines. Organizers say that diversity has become the event's defining feature over its several years of existence.",
    "Restaurant owners reported strong turnout throughout the week, with several noting that the prix-fixe format introduced new customers who might not have otherwise tried their restaurant. A handful of participating spots said they plan to keep modified versions of their restaurant week menus as permanent additions.",
    "City officials say they are exploring an expanded spring edition of the event, citing this year's turnout as evidence of sustained demand."
  ),
});

add({
  title: "Carson City's Arts District Finds Its Footing",
  slug: "carson-citys-arts-district-finds-footing",
  excerpt:
    "A once-quiet stretch of downtown Carson City has slowly developed into a small but genuine arts district.",
  date: "2026-06-26",
  author: authors.vong,
  authorRole: roles.vong,
  category: "entertainment",
  location: "Carson City",
  image: IMG.mountainRange,
  featured: false,
  breaking: false,
  tags: ["Arts", "Culture"],
  body: p(
    "A stretch of downtown Carson City that sat largely vacant a decade ago has slowly transformed into a small but increasingly active arts district, anchored by a handful of galleries, a community print shop, and a converted warehouse now used for local theater productions.",
    "The shift has been gradual rather than the product of a single redevelopment push, with individual artists and small business owners taking on vacant storefronts one at a time over several years. City officials say they have supported the growth mainly by streamlining permitting for gallery and studio spaces rather than through direct investment.",
    "Local artists describe the district's slow, organic growth as part of its appeal, contrasting it with more heavily marketed arts districts in larger cities. \"Nobody planned this out on a map,\" one gallery owner said. \"It just happened because rent was low enough for people to take a chance.\"",
    "That affordability, several business owners acknowledged, may not last as the district gains more attention, a tension familiar to arts districts in growing cities everywhhere."
  ),
});

add({
  title: "Local Creators Are Building Nevada's Next Music Scene",
  slug: "local-creators-building-nevadas-next-music-scene",
  excerpt:
    "A new generation of independent musicians is building audiences in southern Nevada without waiting for Strip venues to notice them.",
  date: "2026-06-19",
  author: authors.vong,
  authorRole: roles.vong,
  category: "entertainment",
  location: "Southern Nevada",
  image: IMG.desertRoad,
  featured: false,
  breaking: false,
  tags: ["Music", "Local Creators"],
  body: p(
    "A new generation of independent musicians in southern Nevada is building audiences through small venues, house shows, and social media rather than waiting for a booking at one of the Strip's major concert venues.",
    "Local music organizers point to a handful of small all-ages venues that have opened in recent years, filling a gap left by the closure of several longtime independent spots. These venues, often operating on thin margins, have become essential incubators for artists still building their live show experience.",
    "Several artists interviewed said streaming platforms have changed how they think about audience building, allowing them to develop a following outside Nevada before ever headlining a hometown show. That shift, they say, has made the traditional path of climbing a local venue hierarchy less central than it once was.",
    "What remains constant, organizers say, is the value of a committed local scene. \"You can build an audience online,\" one venue owner said, \"but you still need a room full of real people to figure out if your songs actually work.\""
  ),
});

/* ---------------- BEAUTY & WELLNESS (6) ---------------- */

add({
  title: "What Nevada Customers Expect from Modern Beauty and Wellness Businesses",
  slug: "nevada-customers-modern-beauty-wellness-businesses",
  excerpt:
    "Customers increasingly expect transparent pricing, cleanliness, respectful communication, and consistent results.",
  date: "2026-07-29",
  author: authors.staff,
  category: "beauty-wellness",
  location: "Las Vegas",
  image: IMG.mountainDusk,
  featured: true,
  breaking: false,
  tags: ["Beauty", "Wellness", "Local Business", "Consumer Experience"],
  body: p(
    "Nevada's beauty and wellness industry has grown substantially over the past decade, expanding well beyond the salons and spas clustered around resort corridors into a genuinely statewide network of independent businesses. That growth has come with rising customer expectations that owners say are reshaping how they operate.",
    "Interviews with salon owners, estheticians, and wellness studio operators across the Las Vegas Valley point to a few consistent themes. Customers increasingly want clear, upfront pricing before services begin, a shift from the more negotiable, in-person pricing conversations that were once common. Several owners said they have moved to publishing full menus with prices online specifically in response to customer feedback.",
    "**Cleanliness and visible sanitation practices have also become a bigger part of how customers evaluate a business**, particularly since heightened health awareness in recent years changed public expectations across many service industries. Some salons now post sanitation certificates prominently and describe sterilization procedures directly to first-time clients.",
    "Consumer advocates say the shift represents a healthy maturing of the industry, but caution that transparency standards remain inconsistent from business to business. State licensing boards handle complaints related to sanitation and service quality, though advocates argue the complaint process itself is not always well understood by consumers.",
    "For an industry built heavily on repeat customers and word-of-mouth referrals, owners say the businesses succeeding long-term are the ones treating transparency not as a compliance requirement but as a genuine point of differentiation."
  ),
});

add({
  title: "Reno Salons Respond to a New Wave of Sanitation Scrutiny",
  slug: "reno-salons-sanitation-scrutiny",
  excerpt:
    "Reno-area salons are updating visible sanitation practices as customers ask more pointed questions about cleanliness standards.",
  date: "2026-07-20",
  author: authors.ashworth,
  authorRole: roles.ashworth,
  category: "beauty-wellness",
  location: "Reno",
  image: IMG.cityStreet,
  featured: false,
  breaking: false,
  tags: ["Salons", "Health and Sanitation"],
  body: p(
    "Salon owners across the Reno area say customers are asking more direct questions about sanitation practices than they did just a few years ago, a shift that has prompted several businesses to update how visibly they communicate their cleaning procedures.",
    "Where sterilization equipment was once kept mostly out of sight, a growing number of salons now display autoclave certifications and single-use tool policies directly at check-in stations. Owners describe the change as customer-driven rather than regulatory, though several noted that state inspection standards have also become more rigorously enforced in recent years.",
    "Not every business has adapted at the same pace. Smaller, owner-operated salons say the cost of upgrading equipment or adding dedicated sanitation staff time can be harder to absorb than for larger operations, even when the underlying practices meet required standards.",
    "Consumer advocates recommend that customers feel comfortable asking salons directly about tool sterilization and licensing before booking, noting that a business's willingness to answer clearly is often as telling as the answer itself."
  ),
});

add({
  title: "Henderson Spas Compete on Transparency, Not Just Treatments",
  slug: "henderson-spas-compete-on-transparency",
  excerpt:
    "As Henderson's spa market grows more crowded, owners say clear pricing and honest expectations are becoming the real competitive edge.",
  date: "2026-07-09",
  author: authors.ashworth,
  authorRole: roles.ashworth,
  category: "beauty-wellness",
  location: "Henderson",
  image: IMG.mountainSunrise,
  featured: false,
  breaking: false,
  tags: ["Spas", "Pricing Transparency"],
  body: p(
    "Henderson's spa market has grown crowded enough in recent years that owners say treatment menus alone no longer set a business apart. Increasingly, the differentiator is something less glamorous: how clearly a spa communicates pricing and realistic outcomes before a customer ever books an appointment.",
    "Several spa owners described a shift away from bundled package pricing, which some customers had criticized as confusing or prone to unexpected upsells, toward simpler, itemized pricing displayed both online and in person. One owner said the change initially worried her staff, who feared it would reduce add-on sales, but ultimately increased customer trust and repeat bookings.",
    "Complaints tracked by local consumer protection resources most often involve mismatched expectations, particularly around treatments marketed with dramatic before-and-after claims. Wellness industry groups have encouraged member businesses to describe expected outcomes more conservatively in marketing materials.",
    "For an industry that depends heavily on repeat visits and referrals, owners say the businesses building the most durable customer relationships are the ones willing to under-promise rather than oversell a single visit."
  ),
});

add({
  title: "Carson City Wellness Studios See Steady Growth in Membership Model",
  slug: "carson-city-wellness-studios-membership-growth",
  excerpt:
    "Fitness and wellness studios in Carson City report steady growth as more customers shift from single visits to ongoing memberships.",
  date: "2026-06-29",
  author: authors.ashworth,
  authorRole: roles.ashworth,
  category: "beauty-wellness",
  location: "Carson City",
  image: IMG.mountainRange,
  featured: false,
  breaking: false,
  tags: ["Fitness", "Wellness Businesses"],
  body: p(
    "Fitness and wellness studios across Carson City report steady growth in membership-based business, a shift owners attribute to customers looking for consistent, ongoing self-care routines rather than occasional single visits.",
    "Several studio owners said the change accelerated as customers grew more comfortable committing to recurring wellness spending, whether for fitness classes, recovery services, or regular skincare maintenance. Membership models, several noted, also give small businesses more predictable monthly revenue than relying entirely on walk-in traffic.",
    "The shift has not been without friction. Some customers have pushed back on long-term contract commitments, prompting several studios to introduce more flexible month-to-month options after losing potential members to competitors with lower commitment barriers.",
    "Owners describe the current environment as generally healthy for the local wellness economy, with enough demand to support multiple studios in a city Carson City's size without significant customer overlap complaints."
  ),
});

add({
  title: "Southern Nevada Nail Salons Navigate New Licensing Standards",
  slug: "southern-nevada-nail-salons-licensing-standards",
  excerpt:
    "Updated state licensing requirements are prompting nail salons across southern Nevada to adjust training and staffing practices.",
  date: "2026-06-21",
  author: authors.ashworth,
  authorRole: roles.ashworth,
  category: "beauty-wellness",
  location: "Southern Nevada",
  image: IMG.desertDunes,
  featured: false,
  breaking: false,
  tags: ["Nail Salons", "Consumer Awareness"],
  body: p(
    "Nail salons across southern Nevada are adjusting training and staffing practices in response to updated state licensing standards, changes regulators say are meant to standardize sanitation training that had previously varied significantly between individual salon owners.",
    "The updated standards require additional continuing education hours focused specifically on infection control, a change some salon owners welcomed as overdue and others described as an added cost burden for small, independently owned shops already operating on thin margins.",
    "Consumer awareness groups say the update is a meaningful improvement but note that licensing alone does not guarantee consistent practice from technician to technician. They continue to recommend that customers watch for basic signs of proper sanitation, including sealed single-use tools and visible sterilization equipment.",
    "State licensing officials say compliance checks will increase over the coming year as the new training requirements are phased in, with a grace period for salons still completing updated certifications."
  ),
});

add({
  title: "Northern Nevada Skincare Businesses Lean Into Local Sourcing",
  slug: "northern-nevada-skincare-local-sourcing",
  excerpt:
    "A growing number of northern Nevada skincare businesses are marketing locally formulated products as part of their customer pitch.",
  date: "2026-06-16",
  author: authors.ashworth,
  authorRole: roles.ashworth,
  category: "beauty-wellness",
  location: "Northern Nevada",
  image: IMG.wideMountain,
  featured: false,
  breaking: false,
  tags: ["Skincare", "Local Beauty Businesses"],
  body: p(
    "A growing number of skincare businesses in northern Nevada are building their customer pitch around locally formulated products, part of a broader trend of small beauty businesses emphasizing regional identity as a point of differentiation.",
    "Several estheticians interviewed said customers respond well to knowing where products are made and by whom, particularly for businesses competing against larger chain spas offering national product lines. A handful of local formulators have begun supplying multiple independent studios directly, creating a small but growing regional supply network.",
    "The trend comes with tradeoffs. Locally formulated products can be more expensive to produce at small scale, and some estheticians said sourcing consistent ingredient supply has been a persistent operational challenge compared with established national brands.",
    "Even so, business owners say the local-sourcing approach has helped smaller studios stand out in a crowded wellness market without competing purely on price against larger competitors."
  ),
});

/* ---------------- SPORTS (4) ---------------- */

add({
  title: "Nevada's High School Football Season Opens with New Contenders",
  slug: "nevada-high-school-football-season-new-contenders",
  excerpt:
    "Several new teams are entering the season as legitimate contenders, reshaping the usual list of favorites across the state.",
  date: "2026-07-23",
  author: authors.staff,
  category: "sports",
  location: "Statewide",
  image: IMG.cityNight,
  featured: true,
  breaking: false,
  tags: ["High School Sports"],
  body: p(
    "Nevada's high school football season kicks off this week with a wider-than-usual field of contenders, as coaches and analysts point to several programs outside the traditional powerhouse tier that have built rosters capable of competing for regional titles.",
    "Coaches across both the Las Vegas and Reno-area leagues credit the shift partly to expanded youth football participation over the past several years, which has deepened the talent pool available to programs that previously struggled to compete with the state's historically dominant schools.",
    "Preseason polls reflect the uncertainty, with voters spreading top-ten votes across a wider range of schools than in recent years. Several coaches described this season's league races as the most unpredictable in nearly a decade.",
    "Below is a snapshot of storylines to watch as the season develops:",
    "- A rebuilding program in the Las Vegas valley returns nearly its entire starting lineup after a breakout playoff run last season.\n- A northern Nevada school is fielding its most experienced roster in program history.\n- Several smaller-classification schools have shown early strength that could carry into the postseason.",
    "Whether the parity holds through the season's second half remains to be seen, but early indications point to one of the more competitive years the state has seen in some time."
  ),
});

add({
  title: "Reno's Minor League Baseball Club Draws Record Crowds",
  slug: "reno-minor-league-baseball-record-crowds",
  excerpt:
    "Reno's minor league baseball franchise is on pace for its highest attendance numbers in the club's history.",
  date: "2026-07-12",
  author: authors.staff,
  category: "sports",
  location: "Reno",
  image: IMG.mountainDusk,
  featured: false,
  breaking: false,
  tags: ["Minor League", "Community Athletics"],
  body: p(
    "Reno's minor league baseball franchise is on pace to set a new single-season attendance record, according to figures released by the club this week, a milestone team officials attribute to a combination of on-field success and expanded community programming.",
    "Beyond the games themselves, the club has leaned into partnerships with local schools and youth leagues, offering discounted group tickets and pregame clinics that team officials say have helped build a younger fan base over the past several seasons.",
    "Local business owners near the stadium say the increased attendance has translated into a noticeable boost for restaurants and bars in the surrounding district on game nights, particularly during weekend series against divisional rivals.",
    "Team officials say they are exploring modest stadium upgrades to accommodate continued growth in attendance, though any major renovation would require a longer planning and funding process."
  ),
});

add({
  title: "Combat Sports Community Grows Around Southern Nevada's Gyms",
  slug: "combat-sports-community-southern-nevada-gyms",
  excerpt:
    "A growing network of boxing and mixed martial arts gyms is turning southern Nevada into a training hub beyond its professional fight scene.",
  date: "2026-06-30",
  author: authors.staff,
  category: "sports",
  location: "Southern Nevada",
  image: IMG.desertRoad,
  featured: false,
  breaking: false,
  tags: ["Combat Sports"],
  body: p(
    "Southern Nevada's reputation as a hub for major professional fight cards has long overshadowed a quieter but steadily growing scene: a network of local boxing and mixed martial arts gyms training amateur and youth athletes across the region.",
    "Gym owners say enrollment in youth combat sports programs has grown significantly over the past several years, driven partly by parents seeking structured physical activity for their children and partly by the visibility of professional fighters who train locally between major events.",
    "Several gyms have added dedicated youth curricula focused on discipline and fitness fundamentals rather than competitive fighting, a shift owners say has broadened the sport's appeal beyond families already interested in competitive combat sports.",
    "Regional amateur boxing and grappling tournaments have grown alongside the gyms, giving local athletes a competitive pathway that did not exist at the same scale a decade ago."
  ),
});

add({
  title: "College Athletics Programs Feel the Effects of Conference Realignment",
  slug: "college-athletics-conference-realignment-effects",
  excerpt:
    "Nevada's college athletics programs are adjusting travel budgets and scheduling as conference realignment reshapes competition.",
  date: "2026-06-23",
  author: authors.staff,
  category: "sports",
  location: "Statewide",
  image: IMG.mountainRange,
  featured: false,
  breaking: false,
  tags: ["College Sports"],
  body: p(
    "Nevada's college athletics programs are adjusting to a new competitive landscape as conference realignment continues to reshape scheduling, travel budgets, and rivalries across the broader region.",
    "Athletic directors at the state's largest universities say increased travel distances for conference competition have added meaningful costs to already tight athletics budgets, forcing difficult conversations about which non-revenue sports can sustain current travel schedules.",
    "Fans have voiced mixed reactions to the changes, with some longtime rivalries disrupted by realignment while new matchups have generated their own early interest. Season ticket renewal data suggests the changes have not significantly affected overall fan engagement so far.",
    "Conference administrators say further changes are possible as media rights negotiations continue to influence how conferences are structured nationally, leaving Nevada's programs to plan for continued uncertainty in the years ahead."
  ),
});

/* ---------------- OPINION (4) ---------------- */

add({
  title: "Nevada Can't Grow Its Way Out of a Water Problem",
  slug: "nevada-cant-grow-out-of-water-problem",
  excerpt:
    "Continued population growth and a shrinking Colorado River allocation cannot both be true forever. Something has to give.",
  date: "2026-07-17",
  author: authors.delgado,
  authorRole: roles.delgado,
  category: "opinion",
  location: "Statewide",
  image: IMG.starrySky,
  featured: false,
  breaking: false,
  tags: ["Water", "Editorial"],
  body: p(
    "Nevada likes to describe its water conservation record as a success story, and by some measures it is. Southern Nevada uses less water per capita today than it did two decades ago, even as its population has grown substantially. But a success story about efficiency is not the same as a solution to scarcity.",
    "The math is simple enough that it shouldn't require a hydrologist to explain: Nevada holds the smallest allocation of any Colorado River basin state, and that allocation is under sustained pressure from a warmer, drier basin-wide climate. Conservation buys time. It does not create new water.",
    "Policymakers have leaned heavily on conservation because it is the politically comfortable option — it asks something of everyone in small increments rather than confronting harder questions about how much more growth the region's water supply can genuinely support. That comfort has a shelf life.",
    "None of this is an argument against growth itself, which brings real economic benefits the state clearly wants. It is an argument for being honest that continued growth and a shrinking river allocation cannot both be assumed indefinitely. At some point, water availability — not zoning maps or investor appetite — will be the real limit on how big Nevada's cities can get. The state would be better served planning for that point now than discovering it during the next serious drought."
  ),
});

add({
  title: "Rural Nevada Deserves a Seat at the Housing Policy Table",
  slug: "rural-nevada-deserves-seat-housing-policy",
  excerpt:
    "Statewide housing policy keeps being written for Las Vegas and Reno. Rural counties are still waiting to be part of the conversation.",
  date: "2026-07-01",
  author: authors.delgado,
  authorRole: "Guest Essay",
  category: "opinion",
  location: "Rural Nevada",
  image: IMG.forestRoad,
  featured: false,
  breaking: false,
  tags: ["Housing", "Rural Nevada"],
  body: p(
    "I have sat through enough legislative hearings on housing policy to notice a pattern: the maps on the screen almost always show Las Vegas or Reno. Rural Nevada, if it appears at all, shows up as a footnote about \"other counties\" that will be considered later.",
    "That pattern isn't malicious. It reflects where most of the state's population lives, and legislators are responding to the pressure they hear most about. But it produces policy that consistently misreads what rural communities actually need.",
    "Our housing shortage in mining and agricultural counties isn't caused by restrictive zoning blocking dense apartment construction, the problem urban-focused bills are usually designed to solve. It's caused by a shortage of buildable, serviced lots and a construction workforce stretched thin across a huge geographic area. A density incentive means very little to a county with no multi-family developer interested in building there in the first place.",
    "What rural counties need looks different: infrastructure funding to open new buildable land, incentives calibrated to employer-driven demand rather than transit corridors we don't have, and, frankly, a standing invitation to help write the bills before they're introduced rather than react to them in committee. We're not asking for special treatment. We're asking to be in the room when the map gets drawn."
  ),
});

add({
  title: "What Local Beauty Businesses Get Right About Trust",
  slug: "what-local-beauty-businesses-get-right-about-trust",
  excerpt:
    "The best beauty and wellness businesses in Nevada succeed by treating honesty as a service, not a marketing angle.",
  date: "2026-06-18",
  author: authors.delgado,
  authorRole: "Community Perspective",
  category: "opinion",
  location: "Las Vegas",
  image: IMG.mountainDusk,
  featured: false,
  breaking: false,
  tags: ["Beauty", "Consumer Trust"],
  body: p(
    "I have gone to the same nail salon in the Las Vegas valley for six years, through two of the owner's relocations and one full staff turnover. I keep going back for a reason that has surprisingly little to do with the manicures themselves.",
    "It's that the owner tells me the truth. If a treatment I'm asking about won't work well for what I actually want, she says so, even when the more expensive option would have been the easier sell. That kind of honesty is not the industry norm, and I think it should be.",
    "Too much of the beauty and wellness marketing I see, locally and nationally, is built around promising more than a single visit can deliver. Dramatic transformations, guaranteed results, before-and-after photos stripped of context. It sells the first appointment well and poisons the tenth.",
    "The businesses that last in this industry, in my experience as a customer and in conversations with other regulars, are the ones willing to under-promise. Trust, once broken by an oversold result, is expensive to rebuild. The owners who understand that aren't just running better businesses ethically. They're running them more sustainably."
  ),
});

add({
  title: "Reno's Growth Needs Better Transit, Not More Lanes",
  slug: "renos-growth-needs-better-transit-not-more-lanes",
  excerpt:
    "Widening roads has not solved Reno's traffic problem before, and it won't this time either.",
  date: "2026-06-15",
  author: authors.delgado,
  authorRole: "Analysis",
  category: "opinion",
  location: "Reno",
  image: IMG.cityStreet,
  featured: false,
  breaking: false,
  tags: ["Transportation", "Reno"],
  body: p(
    "Every few years, someone proposes widening one of Reno's major commuter corridors as the solution to worsening traffic, and every few years, the region discovers that more lanes simply invite more driving. It is a well-documented phenomenon called induced demand, and Reno is not immune to it.",
    "The city's newly funded bus rapid transit corridor along Virginia Street represents a genuinely different approach, and it deserves more enthusiasm than it has received in some corners of local debate. Dedicated transit lanes make buses a time-competitive option against driving, something a standard bus route sharing space with car traffic can rarely achieve.",
    "Skepticism about the project isn't irrational. Reno's low-density development pattern makes transit less convenient for many commuters than it would be in a denser city, and a single corridor won't fix that on its own. But that's an argument for pairing transit investment with the kind of transit-adjacent housing density some current legislation is trying, however imperfectly, to encourage, not an argument for abandoning transit investment altogether.",
    "Reno has tried the more-lanes approach before. It has not solved congestion in the past, and there is no reason to expect a different result this time. A corridor built around moving people rather than cars is worth the disruption of construction, even if the payoff takes longer to materialize than a wider highway would."
  ),
});

/* ---------------- WRITE FILES ---------------- */

let written = 0;
for (const article of articles) {
  const { body, ...frontmatter } = article;
  const fileContent = matter.stringify(body + "\n", frontmatter);
  const filePath = path.join(OUT_DIR, `${frontmatter.slug}.md`);
  fs.writeFileSync(filePath, fileContent, "utf8");
  written += 1;
}

console.log(`Wrote ${written} articles to ${OUT_DIR}`);
