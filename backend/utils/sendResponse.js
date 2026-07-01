const sendResponse = (res, status, message, data = null, error = null) => {
  resData = {
    status,
    message
  }
  if(data) resData.data = data
  if(error) resData.error = error
  res.status(200).json(resData);
};

module.exports = sendResponse;