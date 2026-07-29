import Metadata from "@components/MetaData";
import pageMeta from "@content/meta";

export default function Privacy() {
  return (
    <>
      <Metadata
        title={pageMeta.privacy.title}
        description={pageMeta.privacy.description}
        previewImage={pageMeta.privacy.image}
        keywords={pageMeta.privacy.keywords}
      />
      <div className="max-w-3xl mx-auto px-6 sm:px-8 py-24">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Privacy Policy</h1>
        <div className="prose dark:prose-invert prose-gray max-w-none space-y-6 text-gray-600 dark:text-gray-400">
          <p>This portfolio is a personal website and does not collect any personal data.</p>
          <p>No cookies are set, no tracking scripts are loaded, and no data is shared with third parties.</p>
          <p>If you use the contact form, your message is sent directly via EmailJS and is not stored on any server controlled by this site.</p>
          <p>If you have any questions, reach out via the contact form on the home page.</p>
        </div>
      </div>
    </>
  );
}
