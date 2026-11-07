import LegalPage from "@/components/LegalPage";
export default function Page() { return (
<LegalPage icon="🔐" title="Privacy Policy" updated="7 November 2026">
  <h2>What We Collect</h2>
  <p>Account details you give us (name, email, target exam, qualification, language), your learning activity (lessons completed, test attempts, scores, bookmarks) and basic device/browser information needed to run the website.</p>
  <h2>How We Use It</h2>
  <p>To show your progress, find your weak topics, recommend what to study next, send alerts you asked for, and improve Apexia. We do <strong>not</strong> sell your personal data.</p>
  <h2>On-Device Mode</h2>
  <p>Before you connect an email account, your profile and progress stay in your own browser storage on your device. Connecting an email syncs this data securely to your account.</p>
  <h2>Sharing & Security</h2>
  <p>Data is shared only with the service providers needed to operate Apexia (hosting, database, payments when active) under their security standards. Passwords are never stored by us — email login uses secure magic links via our authentication provider.</p>
  <h2>Your Rights</h2>
  <p>You may view, correct, export or delete your account data at any time from your Dashboard/Settings, or by contacting us. Deletion removes your personal learning data permanently.</p>
</LegalPage>); }
