import type { MetadataRoute } from "next";
import { cityAreas, stateDirectory, toLocationSlug } from "../lib/location-data";

const base = "https://vvvpackersandmovers.vercel.app";
const coreRoutes = ["", "/services", "/locations", "/locations/kochadai", "/about", "/contact", "/best-packers-movers-madurai", "/madurai-packers-movers-guide", "/madurai-moving-services/house-shifting", "/madurai-moving-services/apartment-shifting", "/madurai-moving-services/office-relocation", "/madurai-moving-services/furniture-shifting", "/madurai-moving-services/warehouse-commercial-moving", "/madurai-moving-services/local-interstate-moving"];
const destinationRoutes = ["/packers-movers/madurai", "/packers-movers/chennai", "/packers-movers/coimbatore", "/packers-movers/trichy", "/packers-movers/tirunelveli", "/packers-movers/dindigul", "/packers-movers/theni", "/packers-movers/sivakasi", "/packers-movers/virudhunagar", "/packers-movers/thoothukudi", "/packers-movers/tenkasi", "/packers-movers/nagercoil", "/packers-movers/salem", "/packers-movers/erode", "/packers-movers/tiruppur", "/packers-movers/karur", "/packers-movers/thanjavur", "/packers-movers/pudukkottai", "/packers-movers/rameswaram", "/packers-movers/ramanathapuram", "/packers-movers/vellore", "/packers-movers/hosur", "/packers-movers/bangalore", "/packers-movers/kerala", "/packers-movers/hyderabad", "/packers-movers/mumbai", "/packers-movers/pune", "/packers-movers/delhi"];
const stateRoutes = stateDirectory.map(state => `/locations/${state.slug}`);
const cityRoutes = stateDirectory.flatMap(state => state.cities.map(city => `/locations/${state.slug}/${toLocationSlug(city)}`));
const areaRoutes = stateDirectory.flatMap(state => state.cities.flatMap(city => (cityAreas[city] || []).map(area => `/locations/${state.slug}/${toLocationSlug(city)}/${toLocationSlug(area)}`)));

export default function sitemap():MetadataRoute.Sitemap {
  return [...new Set([...coreRoutes, ...stateRoutes, ...cityRoutes, ...areaRoutes, ...destinationRoutes])].map(url => ({url:`${base}${url}`,lastModified:new Date(),changeFrequency:"monthly",priority:url === "" ? 1 : url.startsWith("/locations/") ? .75 : .7}));
}
