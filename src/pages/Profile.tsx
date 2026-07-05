import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { updateProfile } from "firebase/auth";
import { Link } from "react-router-dom";

import {
  FiMail,
  FiCalendar,
  FiBookmark,
  FiBookOpen,
  FiEdit,
  FiLock,
  FiLogOut,
  FiUser,
} from "react-icons/fi";

import { collection, getDocs } from "firebase/firestore";
import { db } from "../Firebase";

const Profile = () => {
  const { user, logout } = useAuth();

  const [savedArticles, setSavedArticles] = useState<any[]>([]);
  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [saving, setSaving] = useState(false);

  const handleSaveProfile = async () => {
    if (!user) return;

    try {
      setSaving(true);

      await updateProfile(user, {
        displayName,
      });

      alert("Profile updated successfully!");
      setEditing(false);
      window.location.reload();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  const joinedDate = user?.metadata.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString()
    : "Unknown";

  useEffect(() => {
    const fetchArticles = async () => {
      if (!user) return;

      const snapshot = await getDocs(
        collection(db, "users", user.uid, "savedArticles")
      );

      setSavedArticles(snapshot.docs.map((doc) => doc.data()));
    };

    fetchArticles();
  }, [user]);

  return (
    <section className="profile-page">
      <div className="profile-container">

        {/* LEFT CARD */}
        <div className="profile-card">

          <img
            className="profile-avatar"
            src={
              user?.photoURL ||
              `https://ui-avatars.com/api/?name=${
                user?.displayName || "User"
              }&background=59E8C4&color=000`
            }
            alt="Profile"
          />

          {editing ? (
            <input
              className="edit-name-input"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
          ) : (
            <h2>{user?.displayName || "User"}</h2>
          )}

          <p className="profile-email">
            <FiMail /> {user?.email}
          </p>

          <p className="profile-date">
            <FiCalendar /> Joined {joinedDate}
          </p>

          <div className="profile-actions">

            {editing ? (
              <button className="profile-btn" onClick={handleSaveProfile}>
                💾 {saving ? "Saving..." : "Save"}
              </button>
            ) : (
              <button className="profile-btn" onClick={() => setEditing(true)}>
                <FiEdit /> Edit Profile
              </button>
            )}

            <button className="profile-btn">
              <FiLock /> Change Password
            </button>

            <button className="profile-btn logout" onClick={logout}>
              <FiLogOut /> Logout
            </button>

          </div>

          <Link to="/" className="back-home">
            ← Back Home
          </Link>
        </div>

        {/* RIGHT SIDE */}
        <div className="profile-content">

          <h1>Dashboard</h1>

          <div className="stats-grid">

            <div className="stat-card">
              <FiBookmark />
              <div>
                <h2>{savedArticles.length}</h2>
                <span>Saved Articles</span>
              </div>
            </div>

            <div className="stat-card">
              <FiBookOpen />
              <h2>0</h2>
              <span>Reading History</span>
            </div>

            <div className="stat-card">
              <FiUser />
              <h2>0</h2>
              <span>Published</span>
            </div>

            <div className="stat-card">
              🔥
              <h2>0</h2>
              <span>Followers</span>
            </div>

          </div>

          {/* SAVED ARTICLES */}
          <div className="dashboard-box">
            <h3>Saved Articles</h3>

            {savedArticles.length === 0 ? (
              <p>No saved articles.</p>
            ) : (
              savedArticles.map((item, index) => (
                <div key={index} className="saved-card">
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                </div>
              ))
            )}
          </div>

          <div className="dashboard-box">
            <h3>Reading History</h3>
            <p>Your reading history will appear here.</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Profile;