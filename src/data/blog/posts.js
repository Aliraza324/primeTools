import breakEvenPrice from './breakEvenPrice'
import fbaProfitPerUnit from './fbaProfitPerUnit'
import marginVsRoi from './marginVsRoi'

// Add a post: create its file in this folder, then list it here (first = top of the blog).
export const POSTS = [fbaProfitPerUnit, marginVsRoi, breakEvenPrice]

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })

export const formatDate = (date) => dateFormat.format(new Date(date))
