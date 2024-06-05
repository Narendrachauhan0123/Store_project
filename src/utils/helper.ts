export const parsePrice = (price: number):number => {
  return +price.toFixed(2);
}

export const redirectToLogin = (response_slug:string):string => {
  return `https://app.khanglobalstudies.com/login?redirect=https://store.khanglobalstudies.com/${response_slug}`
}
