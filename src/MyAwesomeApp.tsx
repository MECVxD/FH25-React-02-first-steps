import type { CSSProperties } from "react";

const firstName = "Mauricio";
const lastName = "Covarrubias";

const favoriteGames = ["Halo", "GTA Online", "Resident Evil"];
const isActive = true;

const address = {
  zipCode: "ABC-123",
  country: "Mexico",
};

const myStyles: CSSProperties = {
  backgroundColor: "#fafafa",
  borderRadius: isActive ? 10 : 20,
  padding: 10,
  marginTop: 30,
};

export function MyAwesomeApp() {
  return (
    <div data-testid="div-app">
      <h1 data-testid="first-name-title"> {firstName} </h1>
      <h3> {lastName} </h3>

      <p>{2 + 2}</p>
      <p className="mi-clase-favorita"> {favoriteGames.join(", ")} </p>

      <h1> {isActive ? "Activo" : "No activo"} </h1>

      <p style={myStyles}>{JSON.stringify(address)}</p>
    </div>
  );
}

// export const MyAwesomeApp = () => {
//   return (
//     <>
//       <h1>Mauricio</h1>
//       <h3>Covarrubias</h3>
//     </>
//   );
// };
