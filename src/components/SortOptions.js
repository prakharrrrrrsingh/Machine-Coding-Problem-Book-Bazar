import React from "react";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

const SortOptions = ({ onSortChange, currentSort }) => {
  const handleChange = (event) => {
    onSortChange(event.target.value);
  };

  return (
    <FormControl size="small" sx={{ minWidth: 160 }}>
      <InputLabel id="sort-label">Sort by price</InputLabel>
      <Select
        labelId="sort-label"
        id="sort"
        value={currentSort}
        label="Sort by price"
        onChange={handleChange}
      >
        <MenuItem value="none">None</MenuItem>
        <MenuItem value="asc">Low to High</MenuItem>
        <MenuItem value="desc">High to Low</MenuItem>
      </Select>
    </FormControl>
  );
};

export default SortOptions;


