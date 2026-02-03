"use client"

import { Footer } from "@/components/landing/footer"
import { Header } from "@/components/landing/header"

export default function PrivacyPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1 py-12 md:py-24 lg:py-32">
                <div className="container px-4 md:px-6 max-w-4xl mx-auto">
                    <div className="space-y-8">
                        <div className="space-y-2">
                            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Privacy Policy</h1>
                            <div className="text-muted-foreground">
                                <p><strong>POSTCARE.LINK</strong></p>
                                <p>Effective Date: 04.02.2026</p>
                                <p>Last Updated: 04.02.2026</p>
                                <p>Version 1.0</p>
                            </div>
                        </div>

                        <div className="prose prose-blue max-w-none dark:prose-invert">
                            <div className="bg-muted p-6 rounded-lg my-6 border-l-4 border-primary">
                                <h3 className="text-lg font-semibold mt-0">Our Commitment</h3>
                                <p className="mb-0">
                                    Postcare.link is a B2B software platform. We collect only the minimum data required to operate our service. We do not collect, store, or process patient personal information beyond what is strictly necessary for link personalization. This policy describes exactly what we collect, why, and how we protect it.
                                </p>
                            </div>

                            <h2>1. Controller Information</h2>
                            <p>This Privacy Policy is issued by KEMENTAY OÜ, an Estonian private limited company, operating under the brand name Postcare.link. We are the data controller with respect to information collected from registered Clinic users.</p>

                            <div className="overflow-x-auto my-4">
                                <table className="w-full border-collapse text-sm">
                                    <tbody className="divide-y divide-border">
                                        <tr className="bg-muted/50">
                                            <td className="p-3 font-medium w-1/3">Legal Entity</td>
                                            <td className="p-3">KEMENTAY OÜ</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-medium">Registration No.</td>
                                            <td className="p-3">16722853</td>
                                        </tr>
                                        <tr className="bg-muted/50">
                                            <td className="p-3 font-medium">Registered Address</td>
                                            <td className="p-3">Harju maakond, Pudisoo küla, Männimäe/1, 74626 Kuusalu vald, Estonia</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-medium">Privacy Contact</td>
                                            <td className="p-3">contact@postcare.link</td>
                                        </tr>
                                        <tr className="bg-muted/50">
                                            <td className="p-3 font-medium">Data Location</td>
                                            <td className="p-3">European Union (AWS via Supabase)</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-medium">Supervisory Authority</td>
                                            <td className="p-3">Estonian Data Protection Inspectorate (aki.ee)</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h2>2. Scope and Applicability</h2>

                            <h3>2.1 Who This Policy Applies To</h3>
                            <p>This Privacy Policy applies to registered Clinic users of the Postcare.link platform and to individuals who visit our website. It describes how we handle information in connection with our B2B software service.</p>

                            <h3>2.2 Patients Are Not Our Users</h3>
                            <div className="bg-muted p-6 rounded-lg my-6 border-l-4 border-primary">
                                <h3 className="text-lg font-semibold mt-0">Important Clarification</h3>
                                <p className="mb-0">
                                    Individuals who access Care Links (patients) are not users of Postcare.link. They have no account with us and no direct relationship with the Company. We do not collect, store, or process patient personal information in any meaningful capacity. Patients seeking information about how their data is handled should contact the Clinic that shared the Care Link with them.
                                </p>
                            </div>

                            <h2>3. Data We Collect</h2>
                            <p>We operate on a strict data minimization principle. The following tables set out precisely what information we collect, and what information we do not.</p>

                            <h3>3.1 Data Collected from Clinic Users</h3>
                            <div className="overflow-x-auto my-4">
                                <table className="w-full border-collapse text-sm text-left">
                                    <thead className="bg-muted">
                                        <tr>
                                            <th className="p-3 border-b">Data Category</th>
                                            <th className="p-3 border-b">Specific Information</th>
                                            <th className="p-3 border-b">Purpose</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        <tr>
                                            <td className="p-3 font-medium">Account Information</td>
                                            <td className="p-3">Clinic name, business email, phone number, website URL</td>
                                            <td className="p-3">Account registration, communication, and verification</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3 font-medium">Authentication Data</td>
                                            <td className="p-3">Hashed password, session tokens</td>
                                            <td className="p-3">Secure platform access</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-medium">Usage Data</td>
                                            <td className="p-3">Care Links created, templates selected, Credits consumed</td>
                                            <td className="p-3">Service operation and basic analytics</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3 font-medium">Activity Logs</td>
                                            <td className="p-3">Login timestamps, IP addresses</td>
                                            <td className="p-3">Security monitoring and fraud prevention</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-medium">Payment Records</td>
                                            <td className="p-3">Transaction IDs, amounts, package purchased (via Stripe)</td>
                                            <td className="p-3">Billing and Credit management</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3>3.2 Data Associated with Care Links</h3>
                            <div className="overflow-x-auto my-4">
                                <table className="w-full border-collapse text-sm text-left">
                                    <thead className="bg-muted">
                                        <tr>
                                            <th className="p-3 border-b">What We Store</th>
                                            <th className="p-3 border-b">What We Do NOT Store</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        <tr>
                                            <td className="p-3">Unique link code (alphanumeric identifier)</td>
                                            <td className="p-3">Patient full name or surname</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3">Template selected for the link</td>
                                            <td className="p-3">Patient email address or phone number</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3">Date the link was created</td>
                                            <td className="p-3">Patient medical history or records</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3">Number of times the link was viewed (aggregate)</td>
                                            <td className="p-3">Diagnostic or clinical information</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3">Date the link was last accessed</td>
                                            <td className="p-3">Patient insurance or payment details</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3"></td>
                                            <td className="p-3">Any personally identifiable patient information</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3>3.3 First Name Handling</h3>
                            <p>When a Clinic creates a Care Link, they may enter a patient&apos;s first name for the purpose of personalizing the greeting on the Care Link page (e.g., &quot;Hello, Sarah&quot;). This first name is embedded in the link&apos;s content at the time of generation. It is not stored as a separately identifiable, persistent record in our database and is not linked to any patient profile, contact information, or medical data.</p>

                            <h2>4. How We Use the Data</h2>
                            <p>All data collected is used exclusively for the purposes outlined below. We do not use data for advertising, marketing to third parties, or any purpose not described in this policy.</p>

                            <div className="overflow-x-auto my-4">
                                <table className="w-full border-collapse text-sm text-left">
                                    <thead className="bg-muted">
                                        <tr>
                                            <th className="p-3 border-b">Purpose</th>
                                            <th className="p-3 border-b">Description</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        <tr>
                                            <td className="p-3 font-medium">Service Provision</td>
                                            <td className="p-3">Operating the platform, generating Care Links, managing accounts and Credits.</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3 font-medium">Security & Fraud Prevention</td>
                                            <td className="p-3">Monitoring login activity, detecting unauthorized access, maintaining system integrity.</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-medium">Payment Processing</td>
                                            <td className="p-3">Facilitating secure transactions via Stripe for Credit purchases.</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3 font-medium">Platform Improvement</td>
                                            <td className="p-3">Analyzing aggregated, anonymized usage patterns to improve the platform. No individual profiling.</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-medium">Legal Compliance</td>
                                            <td className="p-3">Fulfilling obligations under applicable law, including responding to lawful requests from authorities.</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3 font-medium">Communication</td>
                                            <td className="p-3">Sending account-related notifications (password reset, payment confirmation, Terms updates).</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h2>5. Legal Basis for Processing (GDPR)</h2>
                            <p>For users within the European Economic Area, we process personal data on the following lawful bases:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong>Performance of a Contract (Article 6(1)(b)):</strong> Processing necessary to provide the Postcare.link service, including account management, Care Link generation, and Credit processing.</li>
                                <li><strong>Legitimate Interests (Article 6(1)(f)):</strong> Security monitoring, fraud prevention, and platform optimization. Our legitimate interests do not override your rights; we have assessed that these uses are necessary and proportionate.</li>
                                <li><strong>Legal Obligation (Article 6(1)(c)):</strong> Processing required to comply with applicable legal obligations, including responding to lawful requests from governmental authorities.</li>
                            </ul>

                            <h2>6. Data Sharing</h2>

                            <h3>6.1 Third-Party Service Providers</h3>
                            <p>We share data with the following service providers, solely to the extent necessary for the operation of the platform. All providers are bound by contractual obligations to protect data and process it only as instructed:</p>

                            <div className="overflow-x-auto my-4">
                                <table className="w-full border-collapse text-sm text-left">
                                    <thead className="bg-muted">
                                        <tr>
                                            <th className="p-3 border-b">Provider</th>
                                            <th className="p-3 border-b">Role</th>
                                            <th className="p-3 border-b">Data Location</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        <tr>
                                            <td className="p-3 font-medium">Supabase</td>
                                            <td className="p-3">Database hosting and authentication</td>
                                            <td className="p-3">EU (AWS)</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3 font-medium">Vercel</td>
                                            <td className="p-3">Application hosting and delivery</td>
                                            <td className="p-3">Global CDN, EU primary</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-medium">Stripe</td>
                                            <td className="p-3">Payment processing</td>
                                            <td className="p-3">Global (PCI-DSS compliant)</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3 font-medium">Resend</td>
                                            <td className="p-3">Transactional Email Provider</td>
                                            <td className="p-3">Global (US/EU)</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3>6.2 Legal Disclosures</h3>
                            <p>We may disclose information when required by law, court order, or governmental request, or when necessary to protect the rights, property, or safety of the Company or its users.</p>

                            <h3>6.3 No Sale of Data</h3>
                            <p>We do not sell, rent, or trade personal information to or with third parties under any circumstances.</p>

                            <h2>7. Data Security</h2>
                            <p>We implement appropriate technical and organizational measures to protect personal data against unauthorized access, alteration, disclosure, or destruction. These measures include:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>256-bit SSL/TLS encryption for all data in transit between your device and our servers.</li>
                                <li>Industry-standard security measures.</li>
                                <li>Row-level security policies ensuring that each Clinic account can only access its own data.</li>
                                <li>Secure password hashing using industry-standard algorithms.</li>
                                <li>Regular automated backups with encryption.</li>
                                <li>Continuous monitoring for security threats and anomalies.</li>
                            </ul>
                            <p className="mt-4">No system of transmission over the Internet or electronic storage can be guaranteed to be 100% secure. We take all reasonable steps to protect your information, but we cannot guarantee absolute security.</p>

                            <h2>8. Data Retention</h2>
                            <div className="overflow-x-auto my-4">
                                <table className="w-full border-collapse text-sm text-left">
                                    <thead className="bg-muted">
                                        <tr>
                                            <th className="p-3 border-b">Data Category</th>
                                            <th className="p-3 border-b">Retention Period</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        <tr>
                                            <td className="p-3 font-medium">Clinic account data</td>
                                            <td className="p-3">Duration of active account + 30 days after closure</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3 font-medium">Care Links</td>
                                            <td className="p-3">90 days from creation date (auto-deleted)</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-medium">Activity logs</td>
                                            <td className="p-3">90 days</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3 font-medium">Transaction records</td>
                                            <td className="p-3">7 years (legal/tax compliance requirement)</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-medium">Backups</td>
                                            <td className="p-3">30 days (rolling)</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <p>Upon account termination, personal data shall be permanently deleted in accordance with the above schedule, except where retention is required by law.</p>

                            <h2>9. Your Rights Under GDPR</h2>
                            <p>If you are a resident of the European Economic Area, you have the following rights with respect to your personal data:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong>Right of Access:</strong> You may request a copy of the personal data we hold about you.</li>
                                <li><strong>Right to Rectification:</strong> You may request correction of any inaccurate or incomplete personal data.</li>
                                <li><strong>Right to Erasure (&quot;Right to be Forgotten&quot;):</strong> You may request the deletion of your personal data, subject to certain legal exceptions (e.g., tax record retention requirements).</li>
                                <li><strong>Right to Restriction of Processing:</strong> You may request that we limit the processing of your personal data under certain circumstances.</li>
                                <li><strong>Right to Data Portability:</strong> You may request that we provide your personal data in a structured, commonly used, machine-readable format.</li>
                                <li><strong>Right to Object:</strong> You may object to the processing of your personal data where such processing is based on legitimate interests.</li>
                                <li><strong>Right to Lodge a Complaint:</strong> You may lodge a complaint with the Estonian Data Protection Inspectorate (aki.ee) or any other relevant supervisory authority.</li>
                            </ul>
                            <p className="mt-4">To exercise any of the above rights, please submit a written request to privacy@postcare.link. We shall respond to your request within thirty (30) days. We may ask you to verify your identity before processing your request.</p>

                            <h2>10. Cookies</h2>
                            <h3>10.1 Essential Cookies</h3>
                            <p>We use essential cookies that are strictly necessary for the operation of the Platform. These include session management cookies and authentication tokens. These cookies cannot be disabled without impairing Platform functionality.</p>

                            <h3>10.2 Analytics Cookies</h3>
                            <p>We may use anonymized, aggregated analytics to understand how the Platform is used. Any such data is processed in aggregate and cannot be used to identify individual users. You may disable non-essential cookies through your browser settings.</p>

                            <h2>11. International Data Transfers</h2>
                            <p>Our primary data infrastructure is located within the European Union, ensuring that personal data remains within the EU/EEA where possible. Where transfers outside the EU/EEA are necessary (e.g., for CDN delivery via Vercel), we ensure that appropriate safeguards are in place, including the use of EU Standard Contractual Clauses (SCCs) with the receiving parties.</p>

                            <h2>12. Data Controller vs. Data Processor</h2>
                            <p>The distinction between data controller and data processor is critical to understanding our responsibilities:</p>
                            <div className="overflow-x-auto my-4">
                                <table className="w-full border-collapse text-sm text-left">
                                    <thead className="bg-muted">
                                        <tr>
                                            <th className="p-3 border-b">Postcare.link (Data Processor for Patient Data)</th>
                                            <th className="p-3 border-b">Clinic (Data Controller for Patient Data)</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        <tr>
                                            <td className="p-3">Hosts and delivers Care Links</td>
                                            <td className="p-3">Decides what information to include in links</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3">Processes link view counts (anonymized)</td>
                                            <td className="p-3">Obtains patient consent for communications</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3">Manages platform infrastructure</td>
                                            <td className="p-3">Responsible for HIPAA/GDPR/KVKK compliance</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3">Does NOT make decisions about patient data</td>
                                            <td className="p-3">Must respond to patient data requests</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3">Does NOT independently access patient information</td>
                                            <td className="p-3">Bears primary responsibility for patient data</td>
                                        </tr>
                                        <tr className="bg-muted/30">
                                            <td className="p-3">Reports breaches to Clinic within 72 hours</td>
                                            <td className="p-3">Must maintain records of processing activities</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h2>13. Children&apos;s Privacy</h2>
                            <p>Postcare.link is a B2B platform and is not directed toward individuals under the age of sixteen (16). We do not knowingly collect personal information from minors. If we become aware that personal information has been collected from a minor, we shall delete such information promptly. If you believe we have inadvertently collected information from a minor, please contact privacy@postcare.link immediately.</p>

                            <h2>14. Data Breach Notification</h2>
                            <p>In the event of a personal data breach that is likely to result in high risk to the rights and freedoms of individuals, we shall:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Notify the Estonian Data Protection Inspectorate without undue delay, and in any case within seventy-two (72) hours of becoming aware of the breach.</li>
                                <li>Notify affected Clinic accounts via email, including a description of the nature of the breach, the categories and approximate number of individuals and records affected, and the measures taken or proposed to address the breach.</li>
                                <li>Provide all information necessary for affected parties to take steps to mitigate the potential impact.</li>
                            </ul>

                            <h2>15. Changes to This Privacy Policy</h2>
                            <p>We may update this Privacy Policy from time to time to reflect changes in our practices or applicable law. Material changes shall be communicated to registered Clinic accounts via email no less than thirty (30) days prior to the effective date. Your continued use of the Platform after the effective date of changes constitutes acceptance of the updated policy.</p>

                            <h2>16. Contact</h2>
                            <div className="overflow-x-auto my-4">
                                <table className="w-full border-collapse text-sm text-left">
                                    <tbody className="divide-y divide-border">
                                        <tr className="bg-muted/50">
                                            <td className="p-3 font-medium w-1/3">Privacy & Data Requests</td>
                                            <td className="p-3">privacy@postcare.link</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-medium">General Support</td>
                                            <td className="p-3">support@postcare.link</td>
                                        </tr>
                                        <tr className="bg-muted/50">
                                            <td className="p-3 font-medium">Legal</td>
                                            <td className="p-3">legal@postcare.link</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 font-medium">Registered Office</td>
                                            <td className="p-3">KEMENTAY OÜ, Harju maakond, Pudisoo küla, Männimäe/1, 74626 Kuusalu vald, Estonia</td>
                                        </tr>
                                        <tr className="bg-muted/50">
                                            <td className="p-3 font-medium">Supervisory Authority</td>
                                            <td className="p-3">Estonian Data Protection Inspectorate — aki.ee</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div className="bg-muted p-6 rounded-lg my-8 border-l-4 border-primary">
                                <h3 className="text-lg font-semibold mt-0">Summary</h3>
                                <p className="mb-0">
                                    Postcare.link is a B2B platform. We collect minimal data from Clinics only. We do not collect, store, or process patient personal information. Clinics are responsible for their own regulatory compliance, including patient consent and data protection obligations. All data is stored in the EU and protected with industry-standard security measures.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
