import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export const dynamic = "force-dynamic";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-200 shadow-sm p-8 sm:p-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-500 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Shield className="h-5 w-5" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
        </div>
        <p className="text-sm text-gray-500 mb-8">Last updated: December 5, 2026</p>

        <div className="space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              1. Introduction
            </h2>
            <p>
              Welcome to <strong>StudyHub</strong>, a collaborative study rooms platform designed
              for real-time messaging, shared notes, and file sharing. This Privacy Policy explains
              how we collect, use, store, and protect your personal information when you use our
              application.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              2. Information We Collect
            </h2>
            <p>We collect only the information needed to operate StudyHub and provide its features:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>
                <strong>Account & Profile Information:</strong> Your full name, username, email
                address, encrypted password, and any profile picture you choose to upload.
              </li>
              <li>
                <strong>Google Authentication Data:</strong> If you sign in using Google OAuth, we
                receive your basic profile details (name, email address, and profile avatar) from
                Google to create or authenticate your account.
              </li>
              <li>
                <strong>Messages & Collaborative Content:</strong> Private direct messages sent
                to other users, group chat messages within study rooms, and shared notes created or
                edited with friends.
              </li>
              <li>
                <strong>Uploaded Files:</strong> Documents and media (such as PDFs and images) that
                you upload either to your personal space or inside shared study rooms.
              </li>
              <li>
                <strong>Authentication & Session Data:</strong> JSON Web Tokens (JWT) and
                real-time connection identifiers required to keep you signed in and synchronize
                live updates.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              3. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Create, verify, and manage your StudyHub account.</li>
              <li>
                Deliver real-time private chats, room group discussions, and live collaborative
                note updates.
              </li>
              <li>Store, organize, and serve your uploaded files to authorized recipients.</li>
              <li>Enforce room membership, ownership rules, and platform security.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              4. Data Sharing & Visibility
            </h2>
            <p>
              We do not sell, rent, or trade your personal information. Your content is shared
              strictly based on how you use StudyHub:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>
                <strong>Private Chats & Personal Files:</strong> Accessible only to you and the
                specific user you communicate or share files with.
              </li>
              <li>
                <strong>Study Rooms:</strong> Room messages, shared notes, and room files are
                visible only to active members who have joined that room.
              </li>
              <li>
                <strong>Third-Party Authentication:</strong> Google OAuth is used solely for sign-in
                authentication; we do not share your StudyHub messages, notes, or files back with
                Google.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              5. Data Storage & Security
            </h2>
            <p>
              Application data and uploaded files are hosted on our server infrastructure. We apply
              technical safeguards including password hashing, signed JWT authentication, and
              role-based access checks to protect accounts, private conversations, and files from
              unauthorized access.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              6. Data Retention & Deletion
            </h2>
            <p>
              You retain full control over your data on StudyHub:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>
                <strong>Deleting Files:</strong> You can delete any file you have uploaded at any
                time, removing it from our storage.
              </li>
              <li>
                <strong>Deleting Rooms:</strong> When a room owner deletes a study room, all
                associated room chat messages, shared notes, member records, and uploaded room
                files are permanently deleted.
              </li>
              <li>
                <strong>Deleting Your Account:</strong> You may permanently delete your StudyHub
                account, which removes your personal profile information and associated account
                data.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              7. Your Rights & Inquiries
            </h2>
            <p>
              You have the right to access, update your profile details or avatar, and delete your
              files, rooms, or account directly within the application. If you have any questions
              regarding this Privacy Policy or how your data is handled, you can reach out to our
              support team through the email address provided on our Support page.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}