import { auth } from "@/auth";
import AdminDashboard from "@/component/adminDashboard";
import Footer from "@/component/footer";
import Navbar from "@/component/nav";
import RoleSelection from "@/component/RoleSelection";
import UserDashboard from "@/component/userDashboard";
import VenderDashboard from "@/component/venderDashboard";

import connectDb from "@/lib/db";
import User from "@/models/user.model";

export default async function Home() {
  await connectDb()
  const session = await auth()
  
  if (!session?.user) {
    return <RoleSelection />
  }

  const user = await User.findById(session.user.id)
  
  if (!user) {
    return <RoleSelection />
  }

  const plainUser = JSON.parse(JSON.stringify(user))

  return (
    <div className=" flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 font-sans flex-col ">
      <Navbar user={plainUser} />
      {user.role === "user" ? (
        <UserDashboard />
      ) : user.role === "admin" ? (
        <AdminDashboard />
      ) : (
        <VenderDashboard user={plainUser} />
      )}
      <Footer user={plainUser} />
    </div>
  );
}
