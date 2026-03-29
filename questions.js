const QUESTION_BANK = {
  APLUS: [
    {
      id: 'a1',
      domain: 'Hardware',
      question: 'Which connector is commonly used for network cables?',
      choices: ['RJ-11', 'RJ-45', 'USB-A', 'HDMI'],
      answerIndex: 1,
      explanation: 'RJ-45 is used for Ethernet networking.'
    },
    {
      id: 'a2',
      domain: 'Mobile Devices',
      question: 'Which component is most likely to be replaced in a laptop during regular maintenance?',
      choices: ['CPU', 'Motherboard', 'Battery', 'GPU'],
      answerIndex: 2,
      explanation: 'Laptop batteries degrade over time and are commonly replaced.'
    },
    {
      id: 'a3',
      domain: 'Troubleshooting',
      question: 'A user reports their monitor displays “No Signal.” What should you check first?',
      choices: ['Monitor brightness', 'Power supply', 'Video cable connection', 'Hard drive'],
      answerIndex: 2,
      explanation: 'A loose or disconnected video cable is a common cause of “No Signal.”'
    }
  ],

  NETPLUS: [
    {
      id: 'n1',
      domain: 'Network Topologies',
      question: 'Which topology uses a central device to connect all nodes?',
      choices: ['Bus', 'Ring', 'Star', 'Mesh'],
      answerIndex: 2,
      explanation: 'Star topology uses a central switch or hub.'
    },
    {
      id: 'n2',
      domain: 'Protocols and Ports',
      question: 'Which port does HTTPS use by default?',
      choices: ['80', '443', '21', '25'],
      answerIndex: 1,
      explanation: 'HTTPS uses port 443 for secure web traffic.'
    },
    {
      id: 'n3',
      domain: 'Networking Tools',
      question: 'Which tool would you use to test connectivity between two hosts?',
      choices: ['tracert', 'ping', 'ipconfig', 'nslookup'],
      answerIndex: 1,
      explanation: 'ping sends ICMP echo requests to test connectivity.'
    }
  ],

  SECPLUS: [
    {
      id: 's1',
      domain: 'Threats, Attacks, and Vulnerabilities',
      question: 'What type of attack involves sending fraudulent emails to obtain sensitive information?',
      choices: ['Phishing', 'DoS', 'Man-in-the-middle', 'SQL injection'],
      answerIndex: 0,
      explanation: 'Phishing uses deceptive emails to trick users.'
    },
    {
      id: 's2',
      domain: 'Risk Management',
      question: 'What is the purpose of a vulnerability scan?',
      choices: ['To exploit weaknesses', 'To identify potential security gaps', 'To monitor network traffic', 'To encrypt data'],
      answerIndex: 1,
      explanation: 'Vulnerability scans detect weaknesses before they’re exploited.'
    },
    {
      id: 's3',
      domain: 'Cryptography',
      question: 'Which encryption method uses the same key for encryption and decryption?',
      choices: ['Asymmetric', 'Symmetric', 'Hashing', 'Public key'],
      answerIndex: 1,
      explanation: 'Symmetric encryption uses a single shared key.'
    }
  ]
};
