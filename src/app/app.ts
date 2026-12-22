import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  menuOpen = false;
  currentYear = new Date().getFullYear();

  readonly email = 'damasmaige1@gmail.com';
  readonly phones = [
    { label: '0710 489 797', href: 'tel:+255710489797' },
    { label: '0620 449 020', href: 'tel:+255620449020' }
  ];
  readonly github = 'https://github.com/damapeter20-bot';
  readonly linkedin = 'https://www.linkedin.com/in/damas-maige-055587437';
  readonly cvPath = 'assets/damas-peter-maige-cv.pdf';
  readonly profileImage = 'assets/damas-peter-maige.jpg';

  readonly skills = [
    { name: 'Java & Android Studio', level: 'Mobile application development', icon: 'Java' },
    { name: 'C#', level: 'Programming', icon: 'C#' },
    { name: 'Angular', level: 'Frontend development', icon: 'Ng' },
    { name: 'PHP', level: 'Backend development', icon: 'PHP' },
    { name: 'HTML & CSS', level: 'Web interfaces', icon: 'UI' },
    { name: 'MySQL & Database Design', level: 'Relational data management', icon: 'DB' },
    { name: 'PostgreSQL', level: 'Relational database', icon: 'PG' },
    { name: 'Git, GitHub & GitLab', level: 'Version control and collaboration', icon: 'Git' },
    { name: 'Firebase', level: 'Application services', icon: 'FB' },
    { name: 'Linux, Windows & Networks', level: 'Systems support and monitoring', icon: 'Sys' }
  ];

  readonly projects = [
    {
      number: '01',
      name: 'AgroSphere',
      type: 'Android application · Final year project',
      description: 'Designed and built an Android platform connecting farmers with seed and fertilizer suppliers, with authentication, inventory tracking, ordering and distribution features.',
      stack: ['Java', 'Android Studio', 'MySQL', 'SQLite', 'Firebase'],
      link: ''
    },
    {
      number: '02',
      name: 'Orphanage Management System',
      type: 'Web application',
      description: 'Developed a PHP and MySQL system to manage children’s records, staff information and donation tracking, reducing manual paperwork.',
      stack: ['PHP', 'MySQL', 'Web Development'],
      link: ''
    }
  ];

  readonly experience = [
    {
      role: 'Field Practical Trainee',
      organization: 'TTCL — Rukwa, Network Department',
      period: 'July – September 2025',
      description: 'Supported LAN/WAN monitoring and routine network-device checks, assisted engineers troubleshooting user connectivity issues, and documented recurring incidents.'
    }
  ];

  readonly education = [
    {
      qualification: 'BSc in Computer Science · Studies completed, certificate pending',
      institution: 'Institute of Accountancy Arusha (IAA)',
      period: '2023 – 2026'
    },
    {
      qualification: 'Advanced Certificate of Secondary Education',
      institution: 'Nkasi Secondary School',
      period: '2021 – 2023'
    },
    {
      qualification: 'Certificate of Secondary Education',
      institution: 'Mafulala Secondary School',
      period: '2017 – 2020'
    }
  ];

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (window.scrollY > 20) {
      this.menuOpen = false;
    }
  }
}
