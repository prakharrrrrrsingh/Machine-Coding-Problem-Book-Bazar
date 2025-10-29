 import React from 'react';
 import { Grid, Card, CardContent, Typography, Box } from '@mui/material';

const BookList = ({ books }) => {
   return (
     <Grid container spacing={3}>
       {books.map((book) => (
         <Grid size={{ xs: 12, sm: 6, md: 4 }} key={book.id}>
           <Card 
            elevation={3}
            sx={{ 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column',
              transition: 'transform 0.2s',
              '&:hover': {
                transform: 'scale(1.02)',
              }
            }}
          >
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" component="h2" gutterBottom>
                {book.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                by {book.author}
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2">
                  <strong>Genre:</strong> {book.genre}
                </Typography>
                <Typography variant="body2">
                  <strong>Publisher:</strong> {book.publisher}
                </Typography>
                <Typography variant="h6" color="primary" sx={{ mt: 2 }}>
                  ₹{book.price.toFixed(2)}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default BookList;