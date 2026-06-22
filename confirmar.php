<?php
session_start();
$email=$_SESSION['email']=htmlspecialchars($_POST['email']);
$password=$_SESSION['password']=htmlspecialchars($_POST['password']);


?>


<body>

<input type="hidden" id="email" name="correo" value="<?= $email ?>">
<input type="hidden" id="password" name="contraseña" value="<?= $password ?>">
<script src="main.js"></script>
    
</body>



