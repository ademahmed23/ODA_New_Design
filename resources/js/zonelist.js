/**
 * Page Zone17 Management
 */

'use strict';

// Datatable (js)
document.addEventListener('DOMContentLoaded', function (e) {
  let borderColor, bodyBg, headingColor;

  borderColor = config.colors.borderColor;
  bodyBg = config.colors.bodyBg;
  headingColor = config.colors.headingColor;

  // Variable declaration for table
  const dt_zone_table = document.querySelector('.datatables-zone17'),
    genderObj = {
      male: { title: 'Male', class: 'bg-label-info' },
      female: { title: 'Female', class: 'bg-label-warning' }
    },
    membershipObj = {
      regular: { title: 'Regular', class: 'bg-label-primary' },
      premium: { title: 'Premium', class: 'bg-label-success' },
      vip: { title: 'VIP', class: 'bg-label-danger' }
    };

  // Ajax setup
  $.ajaxSetup({
    headers: {
      'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
    }
  });

  // Zone17 datatable with horizontal scrolling
  if (dt_zone_table) {
    const dt_zone = new DataTable(dt_zone_table, {
      processing: true,
      serverSide: true,
      ajax: {
        url: baseUrl + 'zone17-list',
        dataSrc: function (json) {
          if (typeof json.recordsTotal !== 'number') {
            json.recordsTotal = 0;
          }
          if (typeof json.recordsFiltered !== 'number') {
            json.recordsFiltered = 0;
          }
          json.data = Array.isArray(json.data) ? json.data : [];
          return json.data;
        }
      },
      columns: [
        { data: 'id' },
        { data: 'member_id' },
        { data: 'first_name' },
        { data: 'middle_name' },
        { data: 'last_name' },
        { data: 'woreda' },
        { data: 'gender' },
        { data: 'age' },
        { data: 'education_level' },
        { data: 'address' },
        { data: 'contact_number' },
        { data: 'email' },
        { data: 'position' },
        { data: 'joined_date' },
        { data: 'membership_type' },
        { data: 'membership_fee' },
        { data: 'action' }
      ],
      columnDefs: [
        {
          // Hide the first column (control column)
          targets: 0,
          visible: true,
          searchable: true
        },
        {
          // Member ID - Column 1
          targets: 1,
          render: function (data, type, full, meta) {
            return '<span class="fw-medium">' + (data || 'N/A') + '</span>';
          }
        },
        {
          // Full Name Display (First + Last) - Column 2
          targets: 2,
          render: function (data, type, full, meta) {
            const firstName = full['first_name'] || '';

            const fullName = firstName;

            // Avatar initials
            const stateNum = Math.floor(Math.random() * 6);
            const states = ['success', 'danger', 'warning', 'info', 'primary', 'secondary'];
            const state = states[stateNum];
            const initials = firstName.charAt(0).toUpperCase();

            return `
              <div class="d-flex align-items-center">
                <div class="avatar avatar-sm me-3">
                  <span class="avatar-initial rounded-circle bg-label-${state}">${initials}</span>
                </div>
                <div class="d-flex flex-column">
                  <span class="fw-medium">${fullName.trim()}</span>
                  <small class="text-muted">${full['member_id'] || ''}</small>
                </div>
              </div>
            `;
          }
        },
        {
          // Middle Name - Column 3
          targets: 3,
          render: function (data, type, full, meta) {
            return '<span>' + (data || 'N/A') + '</span>';
          }
        },
        {
          // Last Name - Column 4
          targets: 4,
          render: function (data, type, full, meta) {
            return '<span>' + (data || 'N/A') + '</span>';
          }
        },
        {
          // Woreda - Column 5
          targets: 5,
          render: function (data, type, full, meta) {
            return '<span>' + (data || 'N/A') + '</span>';
          }
        },
        {
          // Gender - Column 6
          targets: 6,
          render: function (data, type, full, meta) {
            const gender = data || 'N/A';
            const genderData = genderObj[gender.toLowerCase()] || { title: gender, class: 'bg-label-secondary' };

            return `
              <span class="badge ${genderData.class}">
                <i class="icon-base ti ${gender.toLowerCase() === 'male' ? 'tabler-gender-male' : 'tabler-gender-female'} me-1"></i>
                ${genderData.title}
              </span>
            `;
          }
        },
        {
          // Age - Column 7
          targets: 7,
          render: function (data, type, full, meta) {
            return '<span class="fw-medium">' + (data || 'N/A') + '</span>';
          }
        },
        {
          // Education Level - Column 8
          targets: 8,
          render: function (data, type, full, meta) {
            const education = data || 'N/A';
            const educationIcons = {
              primary: 'tabler-school',
              secondary: 'tabler-building-school',
              diploma: 'tabler-certificate',
              degree: 'tabler-graduation-cap',
              masters: 'tabler-user-star',
              phd: 'tabler-brain'
            };
            const icon = educationIcons[education.toLowerCase()] || 'tabler-book';

            return `
              <div class="d-flex align-items-center">
                <i class="icon-base ti ${icon} me-2"></i>
                <span>${education}</span>
              </div>
            `;
          }
        },
        {
          // Address - Column 9
          targets: 9,
          render: function (data, type, full, meta) {
            const address = data || 'N/A';
            return `
              <div class="text-truncate" style="max-width: 200px;" title="${address}">
                <i class="icon-base ti tabler-map-pin me-1"></i>
                ${address}
              </div>
            `;
          }
        },
        {
          // Contact - Column 10
          targets: 10,
          render: function (data, type, full, meta) {
            const contact = data || 'N/A';
            return `
              <div>
                <i class="icon-base ti tabler-phone me-1"></i>
                ${contact}
              </div>
            `;
          }
        },
        {
          // Email - Column 11
          targets: 11,
          render: function (data, type, full, meta) {
            const email = data || 'N/A';
            return `
              <div class="text-truncate" style="max-width: 200px;" title="${email}">
                <i class="icon-base ti tabler-mail me-1"></i>
                ${email}
              </div>
            `;
          }
        },
        {
          // Position - Column 12
          targets: 12,
          render: function (data, type, full, meta) {
            const position = data || 'N/A';
            const positionIcons = {
              manager: 'tabler-user-star',
              supervisor: 'tabler-user-check',
              staff: 'tabler-user',
              director: 'tabler-crown',
              coordinator: 'tabler-users'
            };
            const icon = positionIcons[position.toLowerCase()] || 'tabler-briefcase';

            return `
              <div class="d-flex align-items-center">
                <i class="icon-base ti ${icon} me-2"></i>
                <span>${position}</span>
              </div>
            `;
          }
        },
        {
          // Joined Date - Column 13
          targets: 13,
          render: function (data, type, full, meta) {
            const date = data || 'N/A';
            return `
              <div>
                <i class="icon-base ti tabler-calendar me-1"></i>
                ${date}
              </div>
            `;
          }
        },
        {
          // Membership Type - Column 14
          targets: 14,
          render: function (data, type, full, meta) {
            const membership = data || 'N/A';
            const membershipData = membershipObj[membership.toLowerCase()] || {
              title: membership,
              class: 'bg-label-secondary'
            };

            return `
              <span class="badge ${membershipData.class}">
                <i class="icon-base ti tabler-crown me-1"></i>
                ${membershipData.title}
              </span>
            `;
          }
        },
        {
          // Membership Fee - Column 15
          targets: 15,
          render: function (data, type, full, meta) {
            const fee = data || '0';
            const formattedFee = parseFloat(fee).toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            });

            return `
              <span class="fw-medium text-success">
                <i class="icon-base ti tabler-currency-birr me-1"></i>
                ${formattedFee}
              </span>
            `;
          }
        },
        {
          // Actions - Column 16
          targets: 16,
          title: 'Actions',
          searchable: false,
          orderable: false,
          width: '120px',
          render: function (data, type, full, meta) {
            return `
              <div class="d-flex align-items-center gap-2">
                <button class="btn btn-sm btn-icon btn-text-secondary edit-record" data-id="${full['id']}" data-bs-toggle="offcanvas" data-bs-target="#offcanvasAddZone17">
                  <i class="icon-base ti tabler-edit icon-18px"></i>
                </button>
                <button class="btn btn-sm btn-icon btn-text-secondary delete-record" data-id="${full['id']}">
                  <i class="icon-base ti tabler-trash icon-18px"></i>
                </button>
                <button class="btn btn-sm btn-icon btn-text-secondary" title="View Details">
                  <i class="icon-base ti tabler-eye icon-18px"></i>
                </button>
              </div>
            `;
          }
        }
      ],
      order: [[1, 'desc']],
      scrollX: true, // Enable horizontal scrolling
      scrollCollapse: false,
      // fixedColumns: {
      //   left: 2, // Keep first 2 columns fixed (Member ID and Name)
      //   right: 1 // Keep Actions column fixed
      // },
      layout: {
        topStart: {
          rowClass: 'row m-3 my-0 justify-content-between',
          features: [
            {
              pageLength: {
                menu: [10, 25, 50, 100],
                text: '_MENU_'
              }
            }
          ]
        },
        topEnd: {
          features: [
            {
              search: {
                placeholder: 'Search all columns...',
                text: '_INPUT_'
              }
            },
            {
              buttons: [
                {
                  extend: 'collection',
                  className: 'btn btn-label-secondary dropdown-toggle',
                  text: '<i class="icon-base ti tabler-upload me-2 icon-sm"></i>Export',
                  buttons: [
                    {
                      extend: 'print',
                      title: 'Zone17 Members',
                      text: '<i class="icon-base ti tabler-printer me-2"></i>Print',
                      className: 'dropdown-item',
                      exportOptions: {
                        columns: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
                        format: {
                          body: function (inner, coldex, rowdex) {
                            if (!inner || inner.length <= 0) return inner;
                            if (inner.indexOf('<') > -1) {
                              const parser = new DOMParser();
                              const doc = parser.parseFromString(inner, 'text/html');
                              return doc.body.textContent || doc.body.innerText || inner;
                            }
                            return inner;
                          }
                        }
                      },
                      customize: function (win) {
                        win.document.body.style.color = config.colors.headingColor;
                        win.document.body.style.borderColor = config.colors.borderColor;
                        win.document.body.style.backgroundColor = config.colors.bodyBg;
                        const table = win.document.body.querySelector('table');
                        if (table) {
                          table.classList.add('compact');
                          table.style.color = 'inherit';
                          table.style.borderColor = 'inherit';
                          table.style.backgroundColor = 'inherit';
                        }
                      }
                    },
                    {
                      extend: 'csv',
                      title: 'Zone17_Members',
                      text: '<i class="icon-base ti tabler-file-text me-2"></i>CSV',
                      className: 'dropdown-item',
                      exportOptions: {
                        columns: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
                      }
                    },
                    {
                      extend: 'excel',
                      text: '<i class="icon-base ti tabler-file-spreadsheet me-2"></i>Excel',
                      className: 'dropdown-item',
                      exportOptions: {
                        columns: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
                      }
                    },
                    {
                      extend: 'pdf',
                      title: 'Zone17 Members',
                      text: '<i class="icon-base ti tabler-file-code-2 me-2"></i>PDF',
                      className: 'dropdown-item',
                      exportOptions: {
                        columns: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
                      }
                    },
                    {
                      extend: 'copy',
                      text: '<i class="icon-base ti tabler-copy me-2"></i>Copy',
                      className: 'dropdown-item',
                      exportOptions: {
                        columns: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
                      }
                    }
                  ]
                },
                {
                  text: '<i class="icon-base ti tabler-plus icon-sm me-0 me-sm-2"></i><span class="d-none d-sm-inline-block">Add Member</span>',
                  className: 'add-new btn btn-primary',
                  attr: {
                    'data-bs-toggle': 'offcanvas',
                    'data-bs-target': '#offcanvasAddZone17'
                  }
                }
              ]
            }
          ]
        },
        bottomStart: {
          rowClass: 'row mx-3 justify-content-between',
          features: [
            {
              info: {
                text: 'Showing _START_ to _END_ of _TOTAL_ entries'
              }
            }
          ]
        },
        bottomEnd: {
          features: ['paging']
        }
      },
      displayLength: 10,
      language: {
        paginate: {
          first: '<i class="icon-base ti tabler-chevrons-left scaleX-n1-rtl icon-18px"></i>',
          last: '<i class="icon-base ti tabler-chevrons-right scaleX-n1-rtl icon-18px"></i>',
          next: '<i class="icon-base ti tabler-chevron-right scaleX-n1-rtl icon-18px"></i>',
          previous: '<i class="icon-base ti tabler-chevron-left scaleX-n1-rtl icon-18px"></i>'
        }
      },
      initComplete: function () {
        // Remove btn-secondary from export buttons
        document.querySelectorAll('.dt-buttons .btn').forEach(btn => {
          btn.classList.remove('btn-secondary');
        });
      }
    });

    // Delete Record functionality
    document.addEventListener('click', function (e) {
      if (e.target.closest('.delete-record')) {
        const deleteBtn = e.target.closest('.delete-record');
        const member_id = deleteBtn.dataset.id;

        Swal.fire({
          title: 'Are you sure?',
          text: "You won't be able to revert this!",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes, delete it!',
          customClass: {
            confirmButton: 'btn btn-primary me-3',
            cancelButton: 'btn btn-label-secondary'
          },
          buttonsStyling: false
        }).then(function (result) {
          if (result.isConfirmed) {
            fetch(`${baseUrl}zone17-list/${member_id}`, {
              method: 'DELETE',
              headers: {
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content'),
                'Content-Type': 'application/json'
              }
            })
              .then(response => {
                if (response.ok) {
                  dt_zone.draw();
                  Swal.fire({
                    icon: 'success',
                    title: 'Deleted!',
                    text: 'The member has been deleted.',
                    customClass: {
                      confirmButton: 'btn btn-success'
                    }
                  });
                } else {
                  throw new Error('Delete failed');
                }
              })
              .catch(error => {
                console.error(error);
                Swal.fire({
                  icon: 'error',
                  title: 'Error!',
                  text: 'Failed to delete the member.',
                  customClass: {
                    confirmButton: 'btn btn-success'
                  }
                });
              });
          }
        });
      }
    });

    // Edit Record functionality
    document.addEventListener('click', function (e) {
      if (e.target.closest('.edit-record')) {
        const editBtn = e.target.closest('.edit-record');
        const member_id = editBtn.dataset.id;

        document.getElementById('offcanvasAddZone17Label').innerHTML = 'Edit Member';

        fetch(`${baseUrl}zone17-list/${member_id}/edit`)
          .then(response => response.json())
          .then(data => {
            // Populate form fields here
            console.log('Edit data:', data);
            // You'll need to implement this based on your form structure
          })
          .catch(error => {
            console.error('Error fetching data:', error);
          });
      }
    });

    // Add New Button functionality
    const addNewBtn = document.querySelector('.add-new');
    if (addNewBtn) {
      addNewBtn.addEventListener('click', function () {
        document.getElementById('offcanvasAddZone17Label').innerHTML = 'Add New Member';
        // Reset form here
      });
    }
  }

  // Apply DataTable styling
  setTimeout(() => {
    const elementsToModify = [
      { selector: '.dt-buttons .btn', classToRemove: 'btn-secondary' },
      { selector: '.dt-search .form-control', classToRemove: 'form-control-sm' },
      { selector: '.dt-length .form-select', classToRemove: 'form-select-sm', classToAdd: 'ms-0' },
      { selector: '.dt-length', classToAdd: 'mb-md-6 mb-0' },
      {
        selector: '.dt-layout-end',
        classToRemove: 'justify-content-between',
        classToAdd: 'd-flex gap-md-4 justify-content-md-between justify-content-center gap-2 flex-wrap'
      },
      { selector: '.dt-buttons', classToAdd: 'd-flex gap-4 mb-md-0 mb-4' },
      { selector: '.dt-layout-table', classToRemove: 'row mt-2' },
      { selector: '.dt-layout-full', classToRemove: 'col-md col-12', classToAdd: 'table-responsive' }
    ];

    elementsToModify.forEach(({ selector, classToRemove, classToAdd }) => {
      document.querySelectorAll(selector).forEach(element => {
        if (classToRemove) {
          classToRemove.split(' ').forEach(className => element.classList.remove(className));
        }
        if (classToAdd) {
          classToAdd.split(' ').forEach(className => element.classList.add(className));
        }
      });
    });
  }, 100);
});
