import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Paper, Button, Chip } from '@mui/material';
import BookList from './components/BookList';
import FilterDialog from './components/FilterDialog';
import SortOptions from './components/SortOptions';
import books from './data/books';
import './App.css';

function App() {
  const [allBooks, setAllBooks] = useState(books);
  const [filteredBooks, setFilteredBooks] = useState(books);
  const [openFilterDialog, setOpenFilterDialog] = useState(false);
  const [sortOrder, setSortOrder] = useState('none');
  const [filters, setFilters] = useState({
    genre: [],
    author: [],
    publisher: []
  });
  const [activeFilters, setActiveFilters] = useState([]);

  // Get unique values for filter options
  const getUniqueValues = (key) => {
    return [...new Set(allBooks.map(book => book[key]))];
  };

  // Apply filters and sorting
  useEffect(() => {
    let result = [...allBooks];
    
    // Apply filters with OR logic within groups and AND logic between groups
    if (filters.genre.length > 0 || filters.author.length > 0 || filters.publisher.length > 0) {
      result = allBooks.filter(book => {
        const genreMatch = filters.genre.length === 0 || filters.genre.includes(book.genre);
        const authorMatch = filters.author.length === 0 || filters.author.includes(book.author);
        const publisherMatch = filters.publisher.length === 0 || filters.publisher.includes(book.publisher);
        
        return genreMatch && authorMatch && publisherMatch;
      });
    }
    
    // Apply sorting
    if (sortOrder !== 'none') {
      result.sort((a, b) => {
        return sortOrder === 'asc' ? a.price - b.price : b.price - a.price;
      });
    }
    
    setFilteredBooks(result);
    
    // Update active filters
    const active = [];
    if (filters.genre.length > 0) {
      filters.genre.forEach(genre => active.push({ type: 'genre', value: genre }));
    }
    if (filters.author.length > 0) {
      filters.author.forEach(author => active.push({ type: 'author', value: author }));
    }
    if (filters.publisher.length > 0) {
      filters.publisher.forEach(publisher => active.push({ type: 'publisher', value: publisher }));
    }
    setActiveFilters(active);
    
  }, [allBooks, filters, sortOrder]);

  const handleOpenFilterDialog = () => {
    setOpenFilterDialog(true);
  };

  const handleCloseFilterDialog = () => {
    setOpenFilterDialog(false);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setOpenFilterDialog(false);
  };

  const handleSortChange = (order) => {
    setSortOrder(order);
  };

  const handleResetFilters = () => {
    setFilters({
      genre: [],
      author: [],
      publisher: []
    });
    setSortOrder('none');
  };

  const handleRemoveFilter = (type, value) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].filter(item => item !== value)
    }));
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          Book Bazaar
        </Typography>
        
        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Button 
              variant="contained" 
              color="primary" 
              onClick={handleOpenFilterDialog}
              sx={{ mr: 2 }}
            >
              Filter
            </Button>
            <SortOptions onSortChange={handleSortChange} currentSort={sortOrder} />
          </Box>
          
          <Button 
            variant="outlined" 
            color="secondary" 
            onClick={handleResetFilters}
          >
            Reset
          </Button>
        </Box>
        
        {/* Active filters display */}
        {activeFilters.length > 0 && (
          <Box sx={{ mb: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {activeFilters.map((filter, index) => (
              <Chip 
                key={index}
                label={`${filter.type}: ${filter.value}`}
                onDelete={() => handleRemoveFilter(filter.type, filter.value)}
                color="primary"
                variant="outlined"
              />
            ))}
          </Box>
        )}
        
        <Paper elevation={3} sx={{ p: 2, mb: 2 }}>
          <Typography variant="body1">
            Showing {filteredBooks.length} of {allBooks.length} books
          </Typography>
        </Paper>
        
        <BookList books={filteredBooks} />
        
        <FilterDialog 
          open={openFilterDialog}
          onClose={handleCloseFilterDialog}
          onApply={handleFilterChange}
          currentFilters={filters}
          genres={getUniqueValues('genre')}
          authors={getUniqueValues('author')}
          publishers={getUniqueValues('publisher')}
        />
      </Box>
    </Container>
  );
}

export default App;