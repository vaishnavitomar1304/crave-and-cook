import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';

export function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title="Privacy Policy — CRAVE & COOK"
        description="Privacy Policy explaining how CRAVE & COOK handles browser storage, theme preferences, meal plans, and newsletter email subscriptions."
        canonicalPath="/privacy-policy"
      />
      <Breadcrumbs items={[{label: 'Privacy Policy'}]} />
      <h1 className="font-serif-display text-4xl font-semibold mb-6">Privacy Policy</h1>
      <div className="space-y-4 text-sm sm:text-base text-[#79543D] dark:text-[#C8C5B9] leading-relaxed">
        <p>
          CRAVE &amp; COOK respects your privacy. This policy outlines what information is stored locally in your browser versus transmitted when you interact with our website.
        </p>
        <h2 className="font-serif-display text-2xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] pt-3">
          1. Local Browser Storage
        </h2>
        <p>
          Your Light/Dark theme selection, saved Favourite recipes, recent search keywords, and Weekly Meal Planner entries are stored locally in your own browser via <code>localStorage</code>. You can clear them anytime by clearing browser site data or using the in-app clear controls.
        </p>
        <h2 className="font-serif-display text-2xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] pt-3">
          2. Newsletter Subscriptions
        </h2>
        <p>
          When you voluntarily submit your email address in the CRAVE &amp; COOK newsletter form, that email address is saved solely for newsletter dispatch records. We do not sell, rent, or share subscriber emails with third-party advertisers.
        </p>
        <h2 className="font-serif-display text-2xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] pt-3">
          3. Contact Inquiries
        </h2>
        <p>
          Questions or removal requests can be sent directly to{' '}
          <a href="mailto:vaishnavitomar1304@gmail.com" className="underline text-[#354B3C] dark:text-[#F4A261]">
            vaishnavitomar1304@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title="Terms & Conditions — CRAVE & COOK"
        description="Terms and conditions governing use of recipes, calculators, meal planner, and culinary articles on CRAVE & COOK."
        canonicalPath="/terms"
      />
      <Breadcrumbs items={[{label: 'Terms & Conditions'}]} />
      <h1 className="font-serif-display text-4xl font-semibold mb-6">Terms &amp; Conditions</h1>
      <div className="space-y-4 text-sm sm:text-base text-[#79543D] dark:text-[#C8C5B9] leading-relaxed">
        <p>
          Welcome to CRAVE &amp; COOK. By accessing this platform, you agree to use our recipes, guides, calculators, and meal planning tools for personal, educational, and non-commercial kitchen reference unless written permission is granted.
        </p>
        <h2 className="font-serif-display text-2xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] pt-3">
          1. Original Content &amp; Attribution
        </h2>
        <p>
          All original editorial articles, recipe text, brand marks, and tool designs published on CRAVE &amp; COOK remain the intellectual property of CRAVE &amp; COOK (founded by Vaishnavi Tomar).
        </p>
        <h2 className="font-serif-display text-2xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] pt-3">
          2. Kitchen Safety &amp; Allergies
        </h2>
        <p>
          Users are responsible for checking ingredient labels for personal allergens (such as nuts, gluten, dairy, soy, or sesame) and following standard food hygiene and safe cooking temperatures.
        </p>
      </div>
    </div>
  );
}

export function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title="Nutrition & Culinary Disclaimer — CRAVE & COOK"
        description="Important disclaimer regarding estimated nutrition calculations, recipe preparation times, and non-medical educational use on CRAVE & COOK."
        canonicalPath="/disclaimer"
      />
      <Breadcrumbs items={[{label: 'Disclaimer'}]} />
      <h1 className="font-serif-display text-4xl font-semibold mb-6">
        Nutrition &amp; Culinary Disclaimer
      </h1>
      <div className="space-y-4 text-sm sm:text-base text-[#79543D] dark:text-[#C8C5B9] leading-relaxed">
        <div className="rounded-2xl bg-[#F9DFCC]/45 dark:bg-[#242E27] border border-[#79543D]/15 dark:border-[#A9B99A]/15 p-6 text-[#354B3C] dark:text-[#FFF7EB]">
          <p className="font-semibold mb-2">Important Educational Notice</p>
          <p className="text-sm leading-relaxed">
            All calorie, macronutrient, BMI, hydration, and intake calculator outputs on CRAVE &amp; COOK are general educational estimates only. Nothing on this website constitutes medical advice, clinical nutrition therapy, or medical diagnosis.
          </p>
        </div>
        <p>
          <strong>Recipe Timing &amp; Nutrition Variance:</strong> Recipe preparation times, cooking durations, and estimated nutritional breakdowns may vary depending on exact ingredient brands, produce ripeness, stove or oven calibration, portion sizes, and cooking methods.
        </p>
        <p>
          <strong>Density Conversions:</strong> While our Grams-to-Cups, Flour, and Sugar calculators apply ingredient-specific reference densities, weighing dry baking ingredients on a digital kitchen scale always yields the highest consistency.
        </p>
        <p>
          For personalised medical or therapeutic dietary advice, always consult a qualified physician or registered dietitian.
        </p>
      </div>
    </div>
  );
}
