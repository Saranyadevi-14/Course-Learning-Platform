 // Modal functionality
    const enrollBtns = document.querySelectorAll('.enroll-btn');
    const modal = document.getElementById('enrollModal');
    const backdrop = document.getElementById('modalBackdrop');
    const closeBtn = document.getElementById('modalCloseBtn');
    const backBtn = document.getElementById('modalBackBtn');

    function openModal() {
      modal.classList.add('active');
      backdrop.classList.add('active');
      modal.focus();
      document.body.style.overflow = "hidden";
    }
    function closeModal() {
      modal.classList.remove('active');
      backdrop.classList.remove('active');
      document.body.style.overflow = "";
    }
    enrollBtns.forEach(btn => btn.addEventListener('click', openModal));
    closeBtn.addEventListener('click', closeModal);
    backBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);

    window.addEventListener('keydown', e => {
      if(e.key === "Escape") closeModal();
    });

    // Duration selectors
    const optionBtns = modal.querySelectorAll('.option-btn');
    const estimateBox = document.getElementById('modalEstimate');
    const estimates = {
      "1": {
        time: "32 hours/week",
        price: "₹8,418/month",
        total: "Total ₹8,418"
      },
      "3": {
        time: "13 hours/week",
        price: "₹2,806/month",
        total: "Total ₹8,418"
      },
      "6": {
        time: "8 hours/week",
        price: "₹1,404/month",
        total: "Total ₹8,418"
      }
    };
    optionBtns.forEach(btn =>
      btn.addEventListener('click', function() {
        optionBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        const v = btn.getAttribute('data-months');
        estimateBox.innerHTML =
          `<span>
            <span class="label">Estimated study time</span><br>
            ${estimates[v].time}
          </span>
          <span>
            ${estimates[v].price}<br>
            ${estimates[v].total}
          </span>`;
      })
    );