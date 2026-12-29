'use strict'

const {
  kReplyHasStatusCode
} = require('./symbols')

function setErrorStatusCode (reply, err) {
  if (!reply[kReplyHasStatusCode] || reply.statusCode === 200) {
    const statusCode = err == null ? 500 : chooseErrorStatus(err)
    reply.code(statusCode)
  }
}

module.exports = { setErrorStatusCode }

/**
 * @param {{statusCode: int, status: int}} err
 * @returns {int}
 * @ensures 400 <= result && result <= 599
 * @ensures implies((err.statusCode < 400 || err.statusCode > 599) && err.status >= 400 && err.status <= 599, result === err.status)
 * @ensures implies(err.statusCode >= 400 && err.statusCode <= 599, result === err.statusCode)
 */
function chooseErrorStatus (err) {
  let statusCode = 500
  if (err.statusCode >= 400 && err.statusCode <= 599) statusCode = err.statusCode
  else if (err.status >= 400 && err.status <= 599) statusCode = err.status
  return statusCode
}
