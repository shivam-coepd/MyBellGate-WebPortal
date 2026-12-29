export default function Help() {
  return <section className="mx-auto max-w-3xl px-6 py-20 text-slate-800 leading-7">
    <h1 className="text-4xl font-bold">MyGateBell help center</h1>
    <h2 id="account" className="scroll-mt-32 mt-10 text-2xl font-semibold">Trouble signing in?</h2>
    <p className="mt-3">The web portal is for administrators. Residents and guards should use the mobile app. Confirm your registered phone number with your society administrator.</p>
    <p className="mt-3">For password help, <a className="underline" href="mailto:support@mygatebell.com?subject=Account%20access%20help">email support</a> with your society name and role. Never send passwords or one-time codes.</p>
    <h2 id="training" className="scroll-mt-32 mt-10 text-2xl font-semibold">Guard training</h2>
    <ol className="list-decimal space-y-2 pl-6 mt-3">
      <li>Ask your supervisor to confirm your assigned gate and sign-in details.</li>
      <li>For a visitor, confirm the destination flat and send the approval request to the resident.</li>
      <li>Wait for approval before admitting the visitor. If the request is unanswered, follow your society’s escalation procedure.</li>
      <li>Record the departure when the visitor leaves.</li>
    </ol>
    <p className="mt-4"><a className="underline" href="mailto:support@mygatebell.com?subject=Guard%20training">Request training for your team</a></p>
    <h2 className="mt-10 text-2xl font-semibold">Contact support</h2>
    <p className="mt-3">Call <a className="underline" href="tel:+919154829627">+91 9154829627</a> Monday to Friday, 9 am to 6 pm, or email <a className="underline" href="mailto:support@mygatebell.com">support@mygatebell.com</a>.</p>
  </section>
}
