import type { PropsWithChildren } from "react";
import { useLocation } from "react-router-dom";

export function AppShell({ children }: PropsWithChildren) {
  const { pathname } = useLocation();

  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <div>
          <p className="app-shell__eyebrow">Multiplayer Game</p>
          <p className="app-shell__title">Scribble</p>
          <p className="app-shell__lede">
            {pathname === "/"
              ? "Draw, guess and have fun with friends"
              : "A real-time multiplayer drawing and guessing game."}
          </p>
        </div>
      </header>
      <main className="app-shell__main">{children}</main>
    </div>
  );
}
