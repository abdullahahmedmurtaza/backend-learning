// This is a utility that takes a function and essentially wraps it in async await and adds try-catch boilerplate to it.

// There are two approaches to implement this function, important to learn both when working with a team.

// try-catch approach.
const asyncHandler = (func) => async (req, res, next) => {
  try {
    await func(req, res, next);
  } catch (error) {
    res.status(error.code || 500).json({
      success: false,
      message: error.message,
    });
  }
};

// promises approach.
const asyncHandlerPromises = (func) => (req, res, next) => {
  Promise.resolve(func(req, res, next)).catch((err) => next(err));
};
export { asyncHandler, asyncHandlerPromises };
