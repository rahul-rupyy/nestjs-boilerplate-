import { HttpException, HttpStatus } from '@nestjs/common';

export const sendResponse = <T>(data: T, message = 'Success') => {
  return {
    success: true,
    message,
    data,
    timestamp: new Date().toISOString(),
  };
};

export const sendError = (
  message = 'Something went wrong',
  statusCode = HttpStatus.BAD_REQUEST,
  error: any = null,
) => {
  
  throw new HttpException(
    {
      success: false,
      message,
      error,
      timestamp: new Date().toISOString(),
    },
    statusCode,
  );
};