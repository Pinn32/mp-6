import { signIn } from "@/auth"
import styled from "styled-components";

const Button = styled.button`
    color: green;
    padding: calc(3px + 0.25vh) calc(6px + 0.5vh);
    box-sizing: border-box;
    text-align: center;
`;

export default function SignInButton() {
    return (
        <form
            action={async () => {
                "use server"
                await signIn("github")
            }}
        >
            <Button type="submit">Sign in with GitHub</Button>
        </form>
    )
}