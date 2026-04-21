import { auth } from "@/auth";
import HomeContent from "@/components/HomeContent";
import SignInButton from "@/components/SignInButton";
import SignOutButton from "@/components/SignOutButton";

export default async function Home() {
    const session = await auth();
    const username = session?.user?.name ?? null;

    return (
        <HomeContent username={username}>
            {username ? <SignOutButton /> : <SignInButton />}
        </HomeContent>
    );
}
