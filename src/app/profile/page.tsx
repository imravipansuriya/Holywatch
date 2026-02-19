import Navbar from "../../component/Navbar";
import ProfileDetails from "../../component/ProfileDetails";
import ProfileHeader from "../../component/ProfileHeader";
import ProfileSidebar from "../../component/ProfileSidebar";

export default function ProfilePage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 flex">
        {/* Sidebar */}
        <ProfileSidebar />

        {/* Main Content */}
        <div className="flex-1 p-8">
          <ProfileHeader />
          <ProfileDetails />
        </div>
      </div>
    </>
  );
}
