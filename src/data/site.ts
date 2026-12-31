// Identity, navigation and links used across the whole site.
export const site = {
  name: 'Trio Wibowo',
  role: 'Data Analyst',
  /** Areas of work, shown below the role. Four at most reads best. */
  focus: ['Analytics Engineering', 'Dashboards', 'Machine Learning'],
  description:
    'I turn raw data into reliable models, clear dashboards and decisions that teams can act on.',
  availableForWork: true,
  /** Part of src/images/profile.jpg that stays visible: 'left top', 'center', 'right top'... */
  photoPosition: 'left top',
  resume: '/resume/trio_wibowo_resume.pdf',
};

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Dashboards', href: '/visualizations/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'Resume', href: '/resume/' },
];

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/triowibowo/' },
  { label: 'GitHub', href: 'https://github.com/triowibowo21' },
  { label: 'Kaggle', href: 'https://www.kaggle.com/triowibowo28' },
  { label: 'Medium', href: 'https://triowibowo21.medium.com' },
  { label: 'Email', href: 'mailto:triowibowo2810@gmail.com' },
  { label: 'WhatsApp', href: 'https://api.whatsapp.com/send/?phone=6282111544757' },
];
