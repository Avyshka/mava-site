<script setup lang="ts">
import SiteHeader from "../../components/SiteHeader.vue";
import SiteFooter from "../../components/SiteFooter.vue";
import studio from "../../data/studio.json";

// Replace these placeholders and resolve the outstanding privacy review before publishing.
const companyName = studio.name;
const companyCountry = studio.country;
const privacyEmail = studio.privacyEmail;
const publicationDate = "December 9, 2026";
</script>

<template>
  <SiteHeader />
  <main class="privacy-page">
    <p class="eyebrow">{{ companyName}}</p>
    <h1>Privacy &amp; Cookies</h1>
    <p class="privacy-date">Last updated: {{ publicationDate }}</p>

    <article class="privacy-content">
      <section>
        <p>We make games and respect your privacy. This policy explains how we use information on our studio website and any separately hosted playtests. Games on partner platforms are governed by those platforms’ privacy practices.</p>
        <h2>1. Who we are</h2>
        <p>{{ companyName }} is a company registered in {{ companyCountry}}. We are responsible for our own processing of personal data described here.</p>
        <p>Privacy contact: {{ privacyEmail }}.</p>
      </section>
      <section>
        <h2>2. Playing our games</h2>
        <p>Our directly hosted playtests do not require an account. Game progress, high scores, tutorial completion and sound preferences may be saved locally in your browser to provide the features you request. We also store your privacy choice so you do not have to make it every time.</p>
        <p>These local records normally remain until updated or removed. Clearing your browser storage may reset your progress and preferences.</p>
      </section>
      <section>
        <h2>3. Optional gameplay analytics</h2>
        <p>Games with analytics enabled use ByteBrew, Inc. to help us understand gameplay, improve balance and identify problems. Our consent-enabled integration starts only if you allow analytics.</p>
        <p>Information may include:</p>
        <ul>
          <li>A randomly generated player identifier and session identifiers.</li>
          <li>Session duration, scores, achievements and gameplay events.</li>
          <li>Game and SDK versions, screen size, language and country information.</li>
          <li>Technical connection information, including IP addresses available to the service.</li>
        </ul>
        <p>Our legal basis for optional analytics is your consent under Article 6(1)(a) GDPR. Providing this information is optional and declining does not prevent you from playing. We do not use this integration for personalised advertising.</p>
      </section>
      <section>
        <h2>4. Cookies and browser storage</h2>
        <p>Our games use local storage for game functionality and remembering privacy choices. Our ByteBrew integration uses the following analytics cookies when permitted:</p>
        <ul>
          <li><strong>bb_u_id</strong> — randomly generated analytics identifier.</li>
          <li><strong>bb_u_h_init</strong> — analytics initialisation information.</li>
          <li><strong>bb_tr_on</strong> — analytics tracking preference.</li>
        </ul>
        <p>These cookies have a lifetime of up to 365 days each time they are set. The <strong>privacy:consent</strong> local storage record remembers your choice until it is updated or cleared.</p>
      </section>
      <section>
        <h2>5. Managing your choices</h2>
        <p>In consent-enabled games, open Privacy settings to change your analytics choice. Changing it may restart the game. Withdrawing consent stops our integration from sending new gameplay events and triggers removal of its analytics cookies.</p>
        <p>Withdrawal does not affect the lawfulness of processing before withdrawal and does not automatically erase previously collected data. Contact us if you wish to request deletion.</p>
      </section>
      <section>
        <h2>6. Hosting and service providers</h2>
        <p>Our site is hosted on GitHub Pages. GitHub logs visitor IP addresses for security. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</a> for further information.</p>
        <p>If you allow analytics, information is sent to ByteBrew. Its services may process data in the United States. See its <a href="https://docs.bytebrew.io/BBSettings/privacypolicy">Privacy Policy</a> and <a href="https://docs.bytebrew.io/BBSettings/dpa">Data Processing Agreement</a>.</p>
        <p>Games distributed on other platforms, such as CrazyGames or Poki, may use platform-provided advertising, analytics or account features. Consult the privacy policy of the platform you use.</p>
      </section>
      <section>
        <h2>7. Retention and contact requests</h2>
        <p>Local records remain in your browser until updated, expired or removed. ByteBrew describes its retention practices in its privacy policy.</p>
        <p>If you contact us, we use the information you provide to respond and handle your request. Our legal basis is our legitimate interest in responding to enquiries, or compliance with legal obligations where applicable. We retain correspondence for as long as needed for those purposes and applicable legal obligations.</p>
      </section>
      <section>
        <h2>8. Children's privacy</h2>
        <p>Children under 16 should decline analytics. If you believe a child has provided personal data through our analytics integration, please contact us.</p>
      </section>
      <section>
        <h2>9. Your privacy rights</h2>
        <p>Under applicable data protection law, you may have rights to access, correct or erase personal data, restrict processing, object to processing, receive portable data and withdraw consent at any time.</p>
        <p>Contact us at {{ privacyEmail }} to exercise your rights. You may also lodge a complaint with the <a href="https://www.imy.se/en/">Swedish Authority for Privacy Protection (IMY)</a> or another competent supervisory authority.</p>
      </section>
      <section>
        <h2>10. Changes to this policy</h2>
        <p>We may update this policy as our games, services or legal requirements change. If a change requires renewed consent, we will ask for it again.</p>
      </section>
    </article>
  </main>
  <SiteFooter />
</template>
