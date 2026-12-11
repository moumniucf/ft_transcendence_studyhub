import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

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
              StudyHub is a student-built platform for sharing educational materials and studying
              together. This policy explains what happens to information when you create an
              account, use your personal workspace or contribute to a room.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              2. Your account and profile
            </h2>
            <p>
              When you register with email, you provide a full name, username, email address and
              password. StudyHub stores a salted password hash to verify future sign-ins. Your
              account also has an internal identifier, creation and update dates, a role and an
              account status. You can edit your profile and biography, upload an avatar or return
              to the default avatar in Settings.
            </p>
            <p className="mt-2">
              Other signed-in users can see your name, username, email address, biography, profile
              image and joining date on your profile. A person with the URL of an avatar can view
              that image without signing in. Consider this visibility when choosing an image or
              writing about yourself.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              3. Google sign-in and cookies
            </h2>
            <p>
              If you choose Google, your browser visits Google to authorize sign-in. StudyHub
              exchanges the returned code and verifies Google&apos;s identity token. It uses your
              Google account identifier, verified email and available name information to
              recognize you or create a profile and username. A new profile starts with the
              StudyHub default avatar. If a different StudyHub account already uses your email,
              Google sign-in does not automatically link the accounts.
            </p>
            <p className="mt-2">
              StudyHub uses an HTTP-only cookie containing a signed token to identify your session
              and authorize requests and real-time connections. The production cookie requires
              HTTPS. Email sign-in sets a browser session cookie. Google sign-in sets a temporary
              verification cookie for up to five minutes and a sign-in cookie for up to seven
              days. The signed token also has its own configured expiration. Logging out removes
              the sign-in cookie from that browser. You can set a local password in Settings if
              your Google-created account has none.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              4. Personal files and shared rooms
            </h2>
            <p>
              Your personal file space is tied to your account. StudyHub stores file contents and
              information such as the filename, type, size, upload time, category and any
              description you supply. Personal file controls let you organize, preview and remove
              your files. An upload can also put the original filename in your activity history.
            </p>
            <p className="mt-2">
              Other signed-in users can discover rooms and see information such as their names,
              descriptions, categories and member counts. Within a room, members can see its
              member list, including names and email addresses, and can read its chat and notes.
              Uploading a room file lets members see its filename and uploader information and
              preview or download it. While a member, you can remove a file you uploaded there.
              The room owner can also remove room files.
            </p>
            <p className="mt-2">
              The room owner maintains the official note. Members can send proposed edits for the
              owner to review. Community Notes store the title, description, rich-text content,
              author link and dates. Members can read and create them, authors can edit their own,
              and the author or room owner can remove them while in the room. Other members may
              keep copies of resources they receive.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              5. Friends, messages and presence
            </h2>
            <p>
              StudyHub records friendship requests, friendships, chat participants, messages, send
              times and read positions to deliver conversations and show unread counts and
              notifications. Direct conversations are intended for their participants. Starting a
              direct chat and sending new direct messages require friendship. Removing a friend
              leaves the existing conversation history in storage. Room conversations are shared
              with participants in the room.
            </p>
            <p className="mt-2">
              While you are connected, StudyHub maintains connection identifiers and an online
              status. Connected accounts can receive presence updates. Presence is visible beyond
              your friend list. Treat messages as information stored by the service and available
              to the people who receive them.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              6. Activity and study statistics
            </h2>
            <p>
              StudyHub records actions such as accepting a friend request, creating or joining a
              room and uploading a personal file. These entries can include a username, room name
              or filename. You can view recent entries. Administrators and the platform owner can
              view another user&apos;s recent activity. Other ordinary accounts do not have that
              activity view.
            </p>
            <p className="mt-2">
              The dashboard estimates study time from how long your account stays connected. An
              idle connection can count. It displays daily and weekly figures, cumulative hours
              and counts of personal files, friends and rooms you own.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              7. Storage, administration and external services
            </h2>
            <p>
              Account records, file metadata, social connections, messages, notes and activity
              records are stored in PostgreSQL. Uploaded file contents and avatars are stored
              separately on the server. The application uses HTTPS at its public proxy, password
              hashing and account, membership and role checks. People who operate the database,
              file storage or logging systems may have access to information held there.
            </p>
            <p className="mt-2">
              Administrators can review ordinary account records and restrict or restore access.
              The platform owner also manages administrator accounts and roles and can delete
              non-owner accounts. Account-management data can include profile and sign-in provider
              identifiers. The administrative interface focuses on accounts and recent activity.
            </p>
            <p className="mt-2">
              The proxy and application can record technical information such as the connecting IP
              address, requested URL, time, browser details and errors. URLs may include Google
              callback parameters. The current application can also write room-note data to server
              logs when notes are viewed. The application specifies no fixed retention period for
              these logs or backups.
            </p>
            <p className="mt-2">
              Google handles requests when you choose Google sign-in. StudyHub serves its
              application font from the site. Links contributed by users can take you to other
              services. If you contact the team using Support, the form prepares a message in your
              email application. Your email provider handles the message when you send it.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              8. Your choices and deletion
            </h2>
            <p>
              You can edit your profile, reset your avatar, manage personal files, remove a
              friendship or leave a room. Leaving a room does not erase contributions there.
              Deleting a room removes its records, including its notes, membership and room
              conversation, and triggers cleanup of uploaded room files.
            </p>
            <p className="mt-2">
              From Settings, a user or administrator can delete their own account. The
              platform-owner account is protected. Account deletion removes the profile, personal
              file records, categories, memberships, social links, dashboard and associated
              activity entries, authored proposals and messages sent by that account. It also
              removes rooms the account still owns. The service attempts to remove the associated
              personal files, owned-room uploads and custom avatar from disk.
            </p>
            <p className="mt-2">
              Room files and Community Notes you contributed to someone else&apos;s surviving room
              can remain with their author or uploader link cleared. Text already incorporated
              into an official note, other participants&apos; messages, chat identifiers,
              references to you in other people&apos;s records and copies they saved can remain.
              Removing a database record and cleaning up files are separate steps. Logs, backups
              if present and files left by cleanup failures may outlast deletion. StudyHub does
              not specify a common expiry date for all stored content.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              9. Questions and policy changes
            </h2>
            <p>
              Use the <Link href="/support" className="text-indigo-600 hover:text-indigo-500">StudyHub support form</Link> to prepare a privacy question or ask about information you cannot manage in Settings. Check the recipient in your email application before sending. The current policy is available on this page. Please revisit it when StudyHub changes the way a feature handles information. The <Link href="/terms" className="text-indigo-600 hover:text-indigo-500">StudyHub Terms of Service</Link> explain the rules for using the platform.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}