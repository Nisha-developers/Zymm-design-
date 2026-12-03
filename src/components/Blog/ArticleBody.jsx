import React, { useState } from "react";

const TABLE_OF_CONTENTS = [
  { id: "organize-contacts", label: "Organize Your Contacts" },
  { id: "master-group-chats", label: "Master the Art of Group Chats" },
  { id: "utilize-multimedia", label: "Utilize Multimedia Features" },
  { id: "privacy-settings", label: "Be Mindful of Privacy Settings" },
  { id: "customize-notifications", label: "Customize Notifications" },
  { id: "embrace-emojis", label: "Embrace Emojis and GIFs" },
  { id: "backup-conversations", label: "Backup Your Conversations" },
  { id: "stay-informed", label: "Stay Informed About Updates" },
  { id: "practice-digital-etiquette", label: "Practice Digital Etiquette" },
];

const SocialShareLinks = ({ className = "" }) => (
  <div className={className}>
    <p className="text-xs font-semibold text-gray-800 mb-3">Share Article</p>
    <div className="flex items-center gap-2.5">
      {/* Instagram */}
      <a
        href="#share-instagram"
        aria-label="Share on Instagram"
        className="w-7 h-7 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center text-white hover:opacity-90 transition-opacity"
      >
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      </a>

      {/* LinkedIn */}
      <a
        href="#share-linkedin"
        aria-label="Share on LinkedIn"
        className="w-7 h-7 rounded-full bg-[#0A66C2] flex items-center justify-center text-white hover:opacity-90 transition-opacity"
      >
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      </a>

      {/* TikTok */}
      <a
        href="#share-tiktok"
        aria-label="Share on TikTok"
        className="w-7 h-7 rounded-full bg-neutral-900 flex items-center justify-center text-white hover:opacity-90 transition-opacity"
      >
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
        </svg>
      </a>
    </div>
  </div>
);

export default function ArticleBody() {
  const [activeId, setActiveId] = useState("organize-contacts");

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    setActiveId(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-16 text-gray-600">
      <div className="flex flex-col md:flex-row gap-10 lg:gap-16 items-start">
        {/* Left Sticky Sidebar (Desktop Only) */}
        <aside className="hidden md:block w-64 shrink-0 sticky top-24">
          <nav aria-label="Table of contents">
            <ul className="space-y-1">
              {TABLE_OF_CONTENTS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleScrollTo(e, item.id)}
                      className={`block pl-3.5 py-1.5 text-xs transition-colors border-l-2 ${
                        isActive
                          ? "border-blue-500 text-gray-900 font-semibold"
                          : "border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop Share Section */}
          <SocialShareLinks className="mt-8 pl-3.5" />
        </aside>

        {/* Right Main Article Content */}
        <article className="flex-1 max-w-3xl text-sm leading-relaxed space-y-8">
          {/* Intro Paragraph */}
          <p>
            In the fast-paced digital age, messaging apps have become an integral part of our daily
            communication. Whether you're staying in touch with friends, family, or colleagues,
            mastering the art of using messaging apps effectively can enhance your communication
            experience. Here are some tips on how to make the most out of message apps to
            communicate and share seamlessly:
          </p>

          {/* Section 1 */}
          <div id="organize-contacts" className="scroll-mt-24 space-y-2">
            <h2 className="text-base font-bold text-gray-900">Organize Your Contacts</h2>
            <p>
              Keep your messaging app organized by categorizing your contacts into groups or
              creating lists. This makes it easier to find specific contacts and ensures that your
              communications are streamlined and efficient.
            </p>
          </div>

          {/* Section 2 */}
          <div id="master-group-chats" className="scroll-mt-24 space-y-2">
            <h2 className="text-base font-bold text-gray-900">Master the Art of Group Chats</h2>
            <p>
              Group chats are excellent for coordinating plans, discussions, or sharing updates with
              multiple people. However, it's important to be mindful of the group's purpose and not
              overwhelm it with unrelated messages. Mute notifications if needed to avoid unnecessary
              distractions.
            </p>
          </div>

          {/* Section 3 */}
          <div id="utilize-multimedia" className="scroll-mt-24 space-y-2">
            <h2 className="text-base font-bold text-gray-900">Utilize Multimedia Features</h2>
            <p>
              Messaging apps offer more than just text communication. Take advantage of multimedia
              features such as sharing photos, videos, and voice messages to add depth to your
              conversations. This can be especially useful for sharing experiences or information in a
              more engaging way.
            </p>
            <ul className="list-disc pl-5 space-y-1 pt-1">
              <li>Share photos</li>
              <li>Videos</li>
              <li>Voice messages to convey information more vividly.</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div id="privacy-settings" className="scroll-mt-24 space-y-2">
            <h2 className="text-base font-bold text-gray-900">Be Mindful of Privacy Settings</h2>
            <p>
              Prioritize your privacy by familiarizing yourself with the app's privacy settings.
              Adjust who can see your online status, profile picture, and last seen time according
              to your preferences. Additionally, consider enabling two-factor authentication for an
              extra layer of security.
            </p>
          </div>

          {/* Section 5 */}
          <div id="customize-notifications" className="scroll-mt-24 space-y-2">
            <h2 className="text-base font-bold text-gray-900">Customize Notifications</h2>
            <p>
              Customize your app's notification settings to avoid being overwhelmed with constant
              alerts. Prioritize important contacts or groups for immediate notifications, while
              muting less urgent conversations to check at your convenience.
            </p>
          </div>

          {/* Section 6 */}
          <div id="embrace-emojis" className="scroll-mt-24 space-y-2">
            <h2 className="text-base font-bold text-gray-900">Embrace Emojis and GIFs</h2>
            <p>
              Express yourself creatively by using emojis and GIFs. These visual elements add a
              personal touch to your messages and can convey emotions in a lighthearted manner.
              However, use them in moderation to maintain professionalism when needed.
            </p>
          </div>

          {/* Section 7 */}
          <div id="backup-conversations" className="scroll-mt-24 space-y-3">
            <h2 className="text-base font-bold text-gray-900">Backup Your Conversations</h2>
            <p>
              Many messaging apps offer the option to back up your conversations. Regularly back up
              your important chats to prevent data loss in case of device issues or app updates.
              Here are general steps for backing up conversations:
            </p>

            <ul className="list-disc pl-5 space-y-3">
              <li>Open Messaging App</li>
              <li>
                <span className="font-medium text-gray-800">Access Settings</span>
                <p className="mt-0.5">
                  Look for the "Settings" option, usually represented by a gear or three dots in
                  the top right corner.
                </p>
              </li>
              <li>
                <span className="font-medium text-gray-800">Navigate to Chats</span>
                <p className="mt-0.5">
                  In the Settings menu, find and select the "Chats" or "Chat Backup" option.
                </p>
              </li>
              <li>
                <span className="font-medium text-gray-800">Initiate Backup</span>
                <ol className="list-decimal pl-5 mt-1 space-y-1">
                  <li>Look for the "Chat Backup" or a similar option within the Chats menu.</li>
                  <li>Tap on "Back Up" to start the backup process.</li>
                </ol>
              </li>
              <li>
                <span className="font-medium text-gray-800">
                  Choose Backup Frequency and Google Account
                </span>
                <p className="mt-0.5">
                  Set the backup frequency (e.g., daily, weekly) and select the Google account where
                  you want to store the backup.
                </p>
              </li>
              <li>
                <span className="font-medium text-gray-800">Include Media (Optional)</span>
                <ol className="list-decimal pl-5 mt-1 space-y-1">
                  <li>
                    Decide whether you want to include videos and other media files in the backup.
                  </li>
                  <li>This option is usually labeled as "Include videos" or something similar.</li>
                </ol>
              </li>
              <li>
                <span className="font-medium text-gray-800">Start Backup</span>
                <ol className="list-decimal pl-5 mt-1 space-y-1">
                  <li>Tap on "Back Up" or a similar option to begin the backup process.</li>
                  <li>
                    The time it takes to complete the backup depends on the size of your chat
                    history.
                  </li>
                </ol>
              </li>
            </ul>
          </div>

          {/* Mobile Share Section (Visible on small screens at bottom of article) */}
          <SocialShareLinks className="md:hidden pt-4 border-t border-gray-100" />
        </article>
      </div>
    </section>
  );
}