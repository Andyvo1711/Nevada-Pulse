import { getArticleBySlug, getLatestArticles } from "@/lib/articles";
import type { Article } from "@/types/article";
import DoubleExposureHero from "@/components/DoubleExposureHero";
import PulseFeed from "@/components/PulseFeed";
import NevadaNow from "@/components/NevadaNow";
import CitiesAfterDark from "@/components/CitiesAfterDark";
import PoliticsSection from "@/components/PoliticsSection";
import BusinessTechnology from "@/components/BusinessTechnology";
import EntertainmentWall from "@/components/EntertainmentWall";
import BeyondTheLights from "@/components/BeyondTheLights";
import BeautyInTheDesert from "@/components/BeautyInTheDesert";
import SportsSection from "@/components/SportsSection";
import OpinionSection from "@/components/OpinionSection";
import Newsletter from "@/components/Newsletter";

function bySlug(slugs: string[]): Article[] {
  return slugs.map((slug) => getArticleBySlug(slug)).filter((article): article is Article => article !== null);
}

export default function HomePage() {
  const cityStory = getArticleBySlug("reno-transit-overhaul-firm-timeline");
  const desertStory = getArticleBySlug("beyond-the-lights-nevada-back-roads");

  const nevadaFeatured = getArticleBySlug("water-managers-brace-tighter-colorado-river-allocation");
  const nevadaSupporting = bySlug([
    "rural-counties-push-back-housing-bill",
    "henderson-schools-four-new-campuses",
    "carson-city-public-safety-communications-network",
    "northern-nevada-groundwater-fight-turning-point",
  ]);

  const citiesArticles = bySlug([
    "las-vegas-schools-ai-tutoring-pilot",
    "reno-sparks-industrial-market-warehouse-space",
    "carson-city-wellness-studios-membership-growth",
    "henderson-startup-incubator-largest-class",
  ]);

  const politicsLead = getArticleBySlug("legislature-returns-crowded-agenda-housing-water");
  const politicsRest = bySlug([
    "governors-office-defends-budget-priorities",
    "clark-county-commission-race-tightens",
    "washoe-county-ballot-security-measures",
    "push-reform-public-records-law",
  ]);

  const bizFeature = getArticleBySlug("las-vegas-convention-calendar-strong-hospitality-year");
  const techFeature = getArticleBySlug("data-center-boom-reshapes-energy-planning");
  const bizTechSupporting = bySlug([
    "henderson-innovation-district-cleantech-startups",
    "state-agencies-modernize-aging-software-systems",
    "rural-nevada-mining-towns-return-investment",
  ]);

  const entertainmentLead = getArticleBySlug("poster-wall-five-nevada-shows");
  const entertainmentLandscape = bySlug([
    "renos-mural-scene-becoming-destination",
    "henderson-restaurant-week-dining-identity",
  ]);
  const entertainmentRecommendations = bySlug([
    "carson-citys-arts-district-finds-footing",
    "local-creators-building-nevadas-next-music-scene",
  ]);

  const travelFeatured = getArticleBySlug("great-basin-national-park-best-kept-secret");
  const travelSupporting = bySlug([
    "red-rock-canyon-off-season",
    "lake-tahoe-nevada-shoreline-getaway",
    "historic-virginia-city-tourism-preservation",
  ]);

  const beautyFeatured = getArticleBySlug("nevada-customers-modern-beauty-wellness-businesses");
  const beautySupporting = bySlug([
    "reno-salons-sanitation-scrutiny",
    "henderson-spas-compete-on-transparency",
    "southern-nevada-nail-salons-licensing-standards",
    "northern-nevada-skincare-local-sourcing",
  ]);

  const sportsFeatured = getArticleBySlug("nevada-high-school-football-season-new-contenders");
  const sportsRest = bySlug([
    "reno-minor-league-baseball-record-crowds",
    "combat-sports-community-southern-nevada-gyms",
    "college-athletics-conference-realignment-effects",
  ]);

  const opinionArticles = bySlug([
    "nevada-cant-grow-out-of-water-problem",
    "rural-nevada-deserves-seat-housing-policy",
    "what-local-beauty-businesses-get-right-about-trust",
    "renos-growth-needs-better-transit-not-more-lanes",
  ]);

  const pulseArticles = getLatestArticles(10);

  return (
    <>
      {cityStory && desertStory ? (
        <DoubleExposureHero
          headline="Nevada Is Reinventing What Growth Looks Like in the Desert"
          cityStory={cityStory}
          desertStory={desertStory}
        />
      ) : null}

      {pulseArticles.length > 0 ? <PulseFeed articles={pulseArticles} /> : null}

      {nevadaFeatured && nevadaSupporting.length > 0 ? (
        <NevadaNow featured={nevadaFeatured} supporting={nevadaSupporting} />
      ) : null}

      {citiesArticles.length > 0 ? <CitiesAfterDark articles={citiesArticles} /> : null}

      {politicsLead && politicsRest.length > 0 ? (
        <PoliticsSection lead={politicsLead} rest={politicsRest} />
      ) : null}

      {bizFeature && techFeature ? (
        <BusinessTechnology bizFeature={bizFeature} techFeature={techFeature} supporting={bizTechSupporting} />
      ) : null}

      {entertainmentLead && entertainmentLandscape.length > 0 ? (
        <EntertainmentWall
          lead={entertainmentLead}
          landscape={entertainmentLandscape}
          recommendations={entertainmentRecommendations}
        />
      ) : null}

      {travelFeatured && travelSupporting.length > 0 ? (
        <BeyondTheLights featured={travelFeatured} supporting={travelSupporting} />
      ) : null}

      {beautyFeatured && beautySupporting.length > 0 ? (
        <BeautyInTheDesert featured={beautyFeatured} supporting={beautySupporting} />
      ) : null}

      {sportsFeatured && sportsRest.length > 0 ? <SportsSection featured={sportsFeatured} rest={sportsRest} /> : null}

      {opinionArticles.length > 0 ? <OpinionSection articles={opinionArticles} /> : null}

      <Newsletter />
    </>
  );
}
