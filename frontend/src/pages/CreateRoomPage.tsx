import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { api } from "../services/api";
import { useRoomStore } from "../state/roomStore";

function formatRoomCount(count: number) {
  return `${count} ${count === 1 ? "room" : "rooms"} open`;
}

export function CreateRoomPage() {
  const [playerName, setPlayerName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const roomStore = useRoomStore();
  const [roomCount, setRoomCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    api.fetchRoomCount()
      .then(({ count }) => {
        if (active) setRoomCount(count);
      })
      .catch(() => {
        // The count is informational; leave it hidden if the backend cannot be reached.
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setError(null);
      await roomStore.createRoom(playerName);
      navigate("/lobby");
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to create room");
    }
  }

  return (
    <section className="panel panel--narrow placeholder-page">
      <PageHeader
        kicker="New lobby"
        title="Create Room"
        description="Pick a player name, create a room, and continue into the lobby."
      />
      <form className="form" onSubmit={handleSubmit}>
        <label className="form__field">
          <span>Player name</span>
          <input
            className="form__input"
            value={playerName}
            onChange={(event) => setPlayerName(event.target.value)}
            placeholder="Sketch captain"
          />
        </label>
        {error ? <p className="form__error">{error}</p> : null}
        <div className="button-row">
          <button className="button button--primary" type="submit">
            Create and Continue
          </button>
          <button className="button button--secondary" type="button" onClick={() => navigate("/")}>
            Back
          </button>
        </div>
      </form>
      {roomCount !== null ? <p className="room-count">{formatRoomCount(roomCount)}</p> : null}
    </section>
  );
}
