// src/exercises/Part1/FetchMachine.js
import React, { useReducer } from 'react';

const initialState = { status: 'idle', data: null, error: null };

function fetchReducer(state, action) {
  switch (action.type) {
    case 'FETCH_INIT':
      return { ...initialState, status: 'loading' };
    case 'FETCH_SUCCESS':
      // Challenge: Ngăn chặn transition nếu không phải đang loading
      if (state.status !== 'loading') return state;
      return { ...state, status: 'resolved', data: action.payload };
    case 'FETCH_FAILURE':
      if (state.status !== 'loading') return state;
      return { ...state, status: 'rejected', error: action.payload };
    default:
      return state;
  }
}

export default function UserProfile() {
  const [state, dispatch] = useReducer(fetchReducer, initialState);

  const fetchData = async () => {
    dispatch({ type: 'FETCH_INIT' });
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
      const data = await response.json();
      dispatch({ type: 'FETCH_SUCCESS', payload: data });
    } catch (err) {
      dispatch({ type: 'FETCH_FAILURE', payload: err.message });
    }
  };

  return (
    <div>
      <button onClick={fetchData}>Load Profile</button>
      {state.status === 'loading' && <p>Loading...</p>}
      {state.status === 'resolved' && <pre>{JSON.stringify(state.data, null, 2)}</pre>}
      {state.status === 'rejected' && <p>Error: {state.error}</p>}
    </div>
  );
}