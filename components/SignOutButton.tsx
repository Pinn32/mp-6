import { signOut } from "@/auth"
import styled from "styled-components";

const Button = styled.button`
    color: firebrick;
    padding: calc(3px + 0.25vh) calc(6px + 0.5vh);
    box-sizing: border-box;
    text-align: center;
`;

export default function SignOutButton() {
    return (
        <form
            action={async () => {
                "use server"
                await signOut()
            }}
        >
            <Button type="submit">Sign out</Button>
        </form>
    )
}
