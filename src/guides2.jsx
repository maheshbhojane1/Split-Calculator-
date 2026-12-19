import { Head } from 'vite-react-ssg'
import { Link } from 'react-router-dom'
import { EXTRA_GUIDES } from './guides3.jsx'


const DATE = '2026-12-06'

// [[link text|/path/]] becomes an internal link
const rich = t => t.split(/(\[\[.+?\|.+?\]\])/g).map((p, i) => {
  const m = p.match(/^\[\[(.+?)\|(.+?)\]\]$/)
  return m ? <Link key={i} to={m[2]}>{m[1]}</Link> : p
})

export const MORE_GUIDES = [
  {
    slug: 'how-to-split-bills-based-on-income',
    h1: 'How to Split Bills Based on Income',
    blurb: 'Pay the same share of what you earn: the formula, examples, and a hybrid option.',
    desc: 'Learn how to split bills based on income: the formula, worked examples with real numbers, and a hybrid method for couples and roommates.',
    lead: 'Splitting by income means each person pays the same share of what they earn. Here is how to calculate it, when it works, and when a mix is better.',
    sections: [
      ['What splitting by income means', 'Instead of dividing every bill 50/50, each person pays a percentage that matches their share of the combined income. If one person earns 60% of the total, they pay 60% of the shared bills.'],
      ['How to calculate it', '1. Add up the incomes. Use take-home pay or gross pay, but use the same type for everyone. 2. Divide each income by the total to get each percentage. 3. Multiply each shared bill by each person’s percentage.',
        'Example: incomes of $65,000 and $95,000 add up to $160,000, so the shares are 40.6% and 59.4%. On $2,400 rent, that is $975 and $1,425. On a $200 utility bill, it is $81.25 and $118.75.',
        'The by-income mode in the [[split rent calculator|/split-rent-calculator/]] works for any monthly total. Enter the amount and each person’s income to see the shares.'],
      ['When it works well', 'It suits couples and roommates with a large income gap who are comfortable sharing those figures. It keeps the cost of living from taking a much bigger bite out of the lower earner’s pay.'],
      ['When to use a hybrid instead', 'Some households split half of each bill equally and half by income. With $2,400 rent, half ($1,200) split equally is $600 each. The other half split by the same incomes is $487.50 and $712.50. The totals are $1,087.50 and $1,312.50.'],
      ['Keep it fair over time', 'Agree on gross or take-home pay, and review the numbers whenever someone’s income changes, or once a year. Write the percentages down so nobody has to recalculate each month. Living with a partner? See [[how to split bills with your partner|/how-to-split-bills-with-your-partner/]]. Sharing a home with roommates? See [[how to split household bills fairly|/how-to-split-household-bills-fairly/]].']
    ]
  },
  {
    slug: 'how-to-split-household-bills-fairly',
    h1: 'How to Split Household Bills Fairly',
    blurb: 'Utilities, internet, and supplies: equal splits, splits by days present, and house rules.',
    desc: 'How to split household bills fairly between roommates: utilities, internet, and supplies, with equal and days-present methods and worked examples.',
    lead: 'Electricity, water, internet, and supplies add up. Here is how to share them fairly without keeping score every month.',
    sections: [
      ['List what is actually shared', 'Start by writing down every bill the household shares: electricity, water, gas, internet, and shared supplies such as cleaning products. Keep personal costs, like individual phone plans or private streaming accounts, out of the list. Rent usually follows its own rules. See [[how to split rent fairly|/how-to-split-rent-fairly/]].'],
      ['Method 1: split equally', 'When everyone lives there full time and uses about the same, divide the total by the number of people.',
        'Example: internet $60, electricity $120, water $45, and supplies $25 make $250. Shared by 4 roommates, that is $62.50 each.'],
      ['Method 2: split by days present', 'When someone is away often, weight the usage bills by the days each person was home.',
        'Example: electricity is $120 for a 30-day month. Two roommates were home all 30 days and one was home 15. The weights are 30, 30, and 15, which makes 75. The shares are $48, $48, and $24, which add up to $120.'],
      ['Agree on house rules', 'Decide in advance how to treat guests, long stays, and working from home. For example, a guest who stays more than a week could count as an extra person for that month. A person working from home could pay a small flat amount towards electricity. Whatever you choose, write it down.'],
      ['Make paying simple', 'Pick one person to pay each bill and ask everyone to send their share by a set date. For one bill, use the [[split bill calculator|/]]. When several people pay for different things, add everything to the [[split expenses calculator|/split-expenses-calculator/]] to see who owes whom. If incomes differ a lot, see [[how to split bills based on income|/how-to-split-bills-based-on-income/]].']
    ]
  },
  {
    slug: 'how-to-split-group-trip-expenses',
    h1: 'How to Split Group Trip Expenses',
    blurb: 'Track who paid what and settle up with the fewest payments.',
    desc: 'How to split group trip expenses: set the rules, track who paid, and settle up with the fewest payments. Includes a worked example for four friends.',
    lead: 'On a group trip, different people pay for different things. Here is how to track it and settle up with as few payments as possible.',
    sections: [
      ['Agree on the rules first', 'Before the trip, decide who is included in each cost and whether everything is split equally. Settling these questions early prevents most arguments later.'],
      ['Write down each cost and who paid', 'Keep one shared list. For every expense, note what it was, the amount, and who paid. A photo of the receipt helps if anyone asks later.'],
      ['Worked example: four friends', 'Priya pays the hotel ($480), Leo pays the car ($200), and Maya pays for food ($120). Sam pays nothing. The total is $800, so each person’s share is $200.',
        'Priya paid $280 more than her share. Leo paid exactly his share. Maya paid $80 less than hers, and Sam paid $200 less. To settle, Sam pays Priya $200 and Maya pays Priya $80. That is two payments, instead of one payment for every cost.'],
      ['Settle with the fewest payments', 'Work out each person’s balance (what they paid minus their share), then match people who owe money with people who are owed. The [[split expenses calculator|/split-expenses-calculator/]] does this for you. Add the people, add each cost with who paid, and it lists the payments.'],
      ['When someone skips an activity', 'The expenses calculator divides every cost among everyone listed. For an optional activity that only some people joined, work it out separately with the [[split bill calculator|/]], then settle that amount directly between those people.'],
      ['Settle soon after the trip', 'Agree on a deadline, such as a week after you get home, so the amounts do not drift. See also [[how to split a restaurant bill|/how-to-split-a-restaurant-bill/]] for group meals.']
    ]
  },
  {
    slug: 'how-to-break-down-a-receipt-and-split-it',
    h1: 'How to Break Down a Receipt and Split It Fairly',
    blurb: 'Discounts, tax, tip, and shared dishes: a step-by-step receipt split.',
    desc: 'How to break down a receipt and split it fairly: handle shared dishes, discounts, tax, and tip, with a worked example where the shares add up to the total.',
    lead: 'A receipt has more than a total. Here is how to split one by what each person ordered, including shared dishes and discounts.',
    sections: [
      ['What is on the receipt', 'Look for the subtotal, any discount or coupon, the tax, any service charge, and the tip. Check whether a service charge is already included before adding a tip.'],
      ['Step by step', '1. Give each person their own items. 2. Split shared dishes equally between the people who shared them and add that to each person’s items. 3. Add up each person’s items to get their part of the subtotal. 4. Work out the total after discount, tax, and tip. 5. Give each person their percentage of the subtotal times that total.'],
      ['Worked example', 'Alex’s own items are $28, Sam’s are $18, and Priya’s are $12. A shared $12 appetizer adds $4 for each person. The parts of the subtotal are $32, $22, and $16, which makes $70.',
        'A 10% coupon takes off $7, leaving $63. Tax at 8% is $5.04. An 18% tip on the discounted subtotal is $11.34. The total is $79.38.',
        'Each person pays their part of the subtotal times the total: Alex (32/70) pays $36.29, Sam (22/70) pays $24.95, and Priya (16/70) pays $18.14. Together that is $79.38.'],
      ['Check the math', 'The shares must add up to the receipt total. Small rounding differences of a cent are normal. Decide who covers the extra cent, or let a calculator hand it out for you.'],
      ['A faster way', 'For each person’s share, enter their part of the subtotal in the [[split bill calculator|/]] with the number of people set to 1. It adds tax and tip. For a plain even split of the whole bill, set the number of people instead. More tips are in [[how to split a restaurant bill with tax and tip|/how-to-split-a-restaurant-bill/]].']
    ]
  },
  {
    slug: 'how-to-split-bills-with-your-partner',
    h1: 'How to Split Bills With Your Partner',
    blurb: 'Fifty-fifty, proportional, or equal leftover: three ways couples split bills.',
    desc: 'How to split bills with your partner: compare 50/50, proportional to income, and equal leftover money, with one worked example showing all three.',
    lead: 'Couples split bills in different ways. Here are three common methods, with the same example worked out for each.',
    sections: [
      ['Three common approaches', 'Couples usually pick one of three: split everything 50/50, split in proportion to income, or pay so that each person has the same money left over after bills.'],
      ['One example, three results', 'Suppose one partner earns $5,200 a month and the other $3,800. Shared bills are $3,000 a month.',
        '50/50: each pays $1,500. That leaves $3,700 and $2,300.',
        'Proportional to income: the shares are 57.8% and 42.2%, so they pay $1,733.33 and $1,266.67. That leaves $3,466.67 and $2,533.33.',
        'Equal leftover: after $3,000 of bills, $6,000 is left, so each person keeps $3,000. They pay $2,200 and $800.'],
      ['How the methods compare', '50/50 is the simplest, but it takes more from the lower earner’s pay. Proportional splits keep the burden a similar share of each income. Equal leftover is the most generous to the lower earner. There is no single right answer, only what you both agree is fair.'],
      ['Talk about it, then write it down', 'Decide which bills count as shared, whether to use gross or take-home pay, and when you will review the split. Note any changes in income, a move, or a new baby as a reason to revisit it.'],
      ['Work out your numbers', 'For the proportional method, see [[how to split bills based on income|/how-to-split-bills-based-on-income/]] and use the by-income mode in the [[split rent calculator|/split-rent-calculator/]] for any monthly total. For shared costs paid by different people, the [[split expenses calculator|/split-expenses-calculator/]] shows who owes whom.']
    ]
  }
]

MORE_GUIDES.push(...EXTRA_GUIDES)

export const ALL_GUIDES = [
  { slug: 'how-to-split-rent-fairly', h1: 'How to Split Rent Fairly Between Roommates', blurb: 'Equal, by room size, by income, or a mix, with worked examples.' },
  { slug: 'how-to-split-a-restaurant-bill', h1: 'How to Split a Restaurant Bill With Tax and Tip', blurb: 'Tip before or after tax, even splits, and splitting by what each person ordered.' },
  ...MORE_GUIDES
]

export function ArticleGuide({ site, brand, guide: g }) {
  const url = `${site}/${g.slug}/`
  const title = `${g.h1} | ${brand}`
  const ld = {
    '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.desc,
    datePublished: DATE, dateModified: DATE, mainEntityOfPage: url,
    author: { '@type': 'Organization', name: brand }, publisher: { '@type': 'Organization', name: brand }
  }
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={g.desc} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={g.desc} />
        <meta property="og:url" content={url} />
        <script type="application/ld+json">{JSON.stringify(ld)}</script>
      </Head>
      <div className="wrap"><section className="hero2"><div className="copy">
        <h1>{g.h1}</h1><p className="lead">{g.lead}</p>
      </div></section></div>
      <div className="band"><div className="wrap">
        {g.sections.map(([h, ...ps]) => (
          <section className="sec" key={h}><h2>{h}</h2>{ps.map((p, i) => <p key={i}>{rich(p)}</p>)}</section>
        ))}
      </div></div>
    </>
  )
}

export function GuidesHub({ site, brand }) {
  const url = `${site}/guides/`
  const title = `Guides: How to Split Bills, Rent and Expenses | ${brand}`
  const desc = 'Practical guides on splitting rent, bills, and shared expenses fairly, with worked examples and free calculators.'
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={desc} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <meta property="og:url" content={url} />
      </Head>
      <div className="wrap"><section className="hero2"><div className="copy">
        <h1>Guides</h1><p className="lead">Practical, example-driven guides on splitting rent, bills, and shared expenses fairly.</p>
      </div></section></div>
      <div className="band"><div className="wrap"><section className="sec">
        <div className="tools">
          {ALL_GUIDES.map(g => (
            <Link key={g.slug} to={`/${g.slug}/`}><div className="card"><b>{g.h1}</b><span>{g.blurb}</span></div></Link>
          ))}
        </div>
      </section></div></div>
    </>
  )
}
