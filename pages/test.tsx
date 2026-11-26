import { AppTesterForm } from "@/components/app-tester/request-form";
import DefaultLayout from "@/layouts/default";

export default function TestAppPage() {
  return (
    <DefaultLayout title="Test the app - The Dink House">
      <section className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <h1 className="text-4xl font-bold uppercase tracking-wider mb-3">
          Test the app
        </h1>
        <p className="text-gray-400 mb-10">
          A small group will try The Dink House member app before the club
          opens. Tell us where to send your invite.
        </p>

        <div className="space-y-8 text-gray-200 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-dink-lime mb-2">
              How it works
            </h2>
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                Request access below with the email on your app store account.
              </li>
              <li>
                On iPhone, the TestFlight link appears as soon as you submit.
                Open it on that iPhone and install the app.
              </li>
              <li>
                On Android, the Play Store link appears as soon as you submit.
                Open it on that phone and install the app.
              </li>
            </ol>
          </section>

          <AppTesterForm />

          <section>
            <p className="text-sm text-gray-500">
              Requesting access does not add you to the newsletter. iPhone
              testers get the TestFlight link on this page after they submit.
              Android testers get the Play Store link on this page after they
              submit.
            </p>
          </section>
        </div>
      </section>
    </DefaultLayout>
  );
}
