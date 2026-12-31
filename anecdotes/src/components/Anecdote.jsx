import { useAnecdotes, useAnecdotesActions } from "../store";

const Anecdote = () => {
  const anecdotes = useAnecdotes()
  const { incrVote } = useAnecdotesActions()

  return (
    <>
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => incrVote(anecdote.id)}>vote</button>
          </div>
        </div>
      ))}
    </>
  )
}

export default Anecdote
