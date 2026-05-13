import { CATEGORIES } from '../../../lib/categories';
import { deslugifyCity, findCategoryForSubcategory, slugifyCity } from '../../../lib/urlHelpers';
import CategoryContent from './CategoryContent';

const BASE_URL = 'https://thulomart.com';

function getInfo(slug) {
  // Check if slug is a category
  const catMatch = CATEGORIES.find((c) => c.id === slug);
  if (catMatch) {
    return { catInfo: catMatch, subInfo: null, displayName: catMatch.name };
  }
  // Check if slug is a subcategory
  const parentCat = findCategoryForSubcategory(slug);
  const subInfo = parentCat?.subcategories?.find((s) => s.id === slug);
  return {
    catInfo: parentCat,
    subInfo,
    displayName: subInfo?.name || slug?.replace(/-/g, ' '),
  };
}

export async function generateMetadata({ params }) {
  const { slug, city } = params;
  const cityName = deslugifyCity(city);
  const { displayName } = getInfo(slug);

  const title = `${displayName} in ${cityName}`;
  const description = `Browse ${displayName.toLowerCase()} listings in ${cityName}. Find the best deals on ThuloMart, Nepal's #1 marketplace.`;

  return {
    title,
    description,
    openGraph: {
      title: `${title} | ThuloMart`,
      description,
      url: `${BASE_URL}/${slug}/${city}`,
      type: 'website',
    },
    alternates: {
      canonical: `/${slug}/${city}`,
    },
  };
}

export default function CategoryPage({ params }) {
  const { slug, city } = params;
  const cityName = deslugifyCity(city);
  const { catInfo, subInfo } = getInfo(slug);

  return (
    <CategoryContent
      // If slug is a subcategory, pass it; otherwise it's a category-level page
      category={catInfo?.id || slug}
      subcategory={subInfo ? slug : null}
      cityFromUrl={cityName}
    />
  );
}
