import useAuth from "@/utils/useAuth";

function MainComponent() {
  const { signOut } = useAuth();
  const handleSignOut = async () => {
    await signOut({
      callbackUrl: "/",
      redirect: true,
    });
  };
  
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl border border-orange-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Sign Out
          </h1>
          <p className="text-gray-600">Are you sure you want to sign out?</p>
        </div>

        <button
          onClick={handleSignOut}
          className="w-full rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-3 text-base font-medium text-white transition-all hover:from-orange-600 hover:to-amber-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 shadow-lg"
        >
          Sign Out
        </button>
        
        <div className="mt-4 text-center">
          <a
            href="/dashboard"
            className="text-orange-600 hover:text-orange-700 font-medium"
          >
            Cancel
          </a>
        </div>
      </div>
    </div>
  );
}

export default MainComponent;