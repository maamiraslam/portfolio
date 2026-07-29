"use client";

import { useEffect, useState } from "react";

type GithubUser = {
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  avatar_url: string;
};

type GithubRepo = {
  stargazers_count: number;
  language: string | null;
  fork: boolean;
};

export type GithubStats = {
  publicRepos: number;
  followers: number;
  following: number;
  stars: number;
  topLanguages: { name: string; count: number }[];
  avatarUrl: string;
};

type State =
  | { status: "loading" }
  | { status: "error" }
  | { status: "success"; data: GithubStats };

export function useGithubStats(username: string) {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(
            `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error("GitHub API request failed");
        }

        const user: GithubUser = await userRes.json();
        const repos: GithubRepo[] = await reposRes.json();

        const stars = repos.reduce(
          (sum, repo) => sum + (repo.stargazers_count ?? 0),
          0
        );

        const languageCounts = new Map<string, number>();
        repos
          .filter((repo) => !repo.fork && repo.language)
          .forEach((repo) => {
            const lang = repo.language as string;
            languageCounts.set(lang, (languageCounts.get(lang) ?? 0) + 1);
          });

        const topLanguages = Array.from(languageCounts.entries())
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 6);

        if (!cancelled) {
          setState({
            status: "success",
            data: {
              publicRepos: user.public_repos,
              followers: user.followers,
              following: user.following,
              stars,
              topLanguages,
              avatarUrl: user.avatar_url,
            },
          });
        }
      } catch {
        if (!cancelled) setState({ status: "error" });
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return state;
}
