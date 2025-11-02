const express = require('express');
const tourController = require('../controllers/tourController');
const authController = require('../controllers/authController');
const reviewRoutes = require('./reviewRoutes');

const router = express.Router();

// checkID is not exists but this middleware is still for Know about param...
// router.param('id', tourController.checkID);

// Nested routes
// get /tours/is383982df/reviews
// post /tours/is383982df/reviews
// get /tours/is383982df/reviews/ifo78237m
// code:
// router.post(
//   '/:tourId/reviews',
//   authController.protect,
//   authController.restrictTo('user'),
//   reviewController.createReview,
// );

// Nested routes in good way(seperate tourRoutes of reviewRoutes) >> code:
router.use('/:tourId/reviews', reviewRoutes);

router.get(
  '/top-5-cheap',
  tourController.aliasTopTours,
  tourController.getAllTours,
);

router.get('/getToursStats', tourController.getToursStats);
router.get(
  '/monthly-plan/:year',
  authController.protect,
  authController.restrictTo('admin', 'lead-guide', 'guide'),
  tourController.getMonthlyPlan,
);

router.get(
  '/tours-within/:distance/center/:latlng/unit/:unit',
  tourController.getToursWithin,
);
// /tours-within/50/center/-40,45/unit/mi (with params, it is a good practice)
// /tours-within?distance=50&center=-40,45&unit=mi   (with query string, but not a good practice)

router.get('/distances/:latlng/unit/:unit', tourController.getDistances);

router.get('/', tourController.getAllTours);
router.post(
  '/',
  authController.protect,
  authController.restrictTo('admin', 'lead-guide'),
  tourController.createTour,
);
router.get('/:id', tourController.getTour);
router.patch(
  '/:id',
  authController.protect,
  authController.restrictTo('admin', 'lead-guide'),
  tourController.updateTour,
);
router.delete(
  '/:id',
  authController.protect,
  authController.restrictTo('admin', 'lead-guide'),
  tourController.deleteTour,
);

module.exports = router;
