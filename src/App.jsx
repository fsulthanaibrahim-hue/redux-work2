//  //===========================redux==============================
// import React from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchJoke } from "./redux/actions";

// function App() {
//   const dispatch = useDispatch();
//   const { loading, joke, error } = useSelector((state) => state);

//   return (
//     <div style={{ textAlign: "center", marginTop: "30px" }}>
//       <h2>Redux Thunk - Random Joke 😄</h2>

//       <button onClick={() => dispatch(fetchJoke())}>Get Joke</button>

//       {loading && <p>Loading...</p>}
//       {error && <p style={{ color: "red" }}>Error: {error}</p>}
//       {joke && <p style={{ marginTop: "20px" }}>{joke}</p>}
//     </div>
//   );
// }
// export default App;


//  //=========================redux six===========================
// import React from "react";
// import { useSelector } from "react-redux";
// import { selectUserById, selectPostsByUser } from "./redux six/selectors";

// function UserProfile({ userId }) {
//   const user = useSelector((state) => selectUserById(userId)(state));
//   const posts = useSelector((state) => selectPostsByUser(userId)(state));

//   return (
//     <div style={{ textAlign: "center" }}>
//       <h2>User: {user.name}</h2>
//       <h3>Posts:</h3>
//       <ul>
//         {posts.map((p) => (
//           <li key={p.id}>{p.title}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default function App() {
//   return <UserProfile userId={1} />;
// }


//  //======================(app, features, tests)=====================================
// import React from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { fetchStart, fetchSuccess, fetchError } from "./features/userSlice";

// function App() {
//     const { users, loading, error } = useSelector((state) => state.users);
//     const dispatch = useDispatch();

//     const fetchUsers = async () => {
//         dispatch(fetchStart());
//         try {
//             const response = await fetch("https://jsonplaceholder.typicode.com/users");
//             const data = await response.json();
//             dispatch(fetchSuccess(data));
//         } catch (err) {
//             dispatch(fetchError("Failed to load users"));
//         }
//     };

//     return (
//         <div style={{ textAlign: "center" }}>
//             <h2>User List</h2>
//             <button onClick={fetchUsers}>Fetch Users</button>

//             {loading && <p>Loading...</p>}
//             {error && <p style={{ color: "red" }}>{error}</p>}

//             <ul>
//                 {users.map((u) => (
//                     <li key={u.id}>{u.name}</li>
//                 ))}
//             </ul>
//         </div>
//     );
// }
// export default App;

