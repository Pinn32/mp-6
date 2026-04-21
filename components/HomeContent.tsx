"use client";

import styled from "styled-components";
import { ReactNode } from "react";

const StyledH1 = styled.h1`
    margin: 8vh auto 6vh auto;
    text-align: center;
    max-width: 100vw;
    font-size: calc(20px + 5vh);
    font-weight: initial;
`;

const StyledSection = styled.section`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;

    & h2 {
        margin-bottom: 1vh;
        font-size: calc(16px + 2vh);
    }

    & p {
        margin-bottom: 5vh;
    }
`;

export default function HomeContent({ username, children }: { username: string | null; children: ReactNode }) {
    return (
        <>
            <StyledH1>Hi there_</StyledH1>
            <StyledSection>
                <h2>Welcome to OAuth App</h2>
                {username ? (
                    <p>Welcome, {username}!</p>
                ) : (
                    <p>You can log in using your GitHub Account.</p>
                )}
                {children}
            </StyledSection>
        </>
    );
}
