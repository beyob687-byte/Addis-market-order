import{ withVat , format} from './pricing.js'
import { orders } from './orders.js'

const summary = orders.map(order => {
    const total = order.items.reduce((sum, items) => sum + (items.price * items.qty), 0)

return {...order, total:withVat(total)}})

const expencive = summary.filter(order => order.total > 500);


expencive.forEach(order => {
  console.log(`Customer: ${order.customer}`);
  console.log(`Total: ${format(order.total)} ETB`);
  console.log("Items:");
  order.items.forEach(item => {
    console.log(`- ${item.name}:${item.qty}:${item.price} ETB`);
  });

});

const grandTotal = expencive.reduce((sum, order) => sum + order.total, 0);
console.log(`Grand Total: ${format(grandTotal)} ETB`);
