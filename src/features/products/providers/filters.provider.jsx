// "use client";

// import { createContext, useReducer } from "react";

// import { filtersReducer } from "../reducers/filters.reducer";

// export const FiltersContext = createContext({
//   filters: {},
//   dispatchFilters: () => {},
// });

// export default function FiltersProvider({ children, defaultFilters }) {
//   const [filters, dispatchFilters] = useReducer(filtersReducer, defaultFilters);

//   return (
//     <FiltersContext.Provider value={{ filters, dispatchFilters }}>
//       {children}
//     </FiltersContext.Provider>
//   );
// }

"use client";

import { useReducer } from "react";

import { FiltersContext } from "./../context/filters.context";
import { filtersReducer } from "./../reducers/filters.reducer";

export default function FiltersProvider({ children, defaultFilters = {} }) {
  const [filters, dispatchFilters] = useReducer(filtersReducer, defaultFilters);

  return (
    <FiltersContext.Provider value={{ filters, dispatchFilters }}>
      {children}
    </FiltersContext.Provider>
  );
}
